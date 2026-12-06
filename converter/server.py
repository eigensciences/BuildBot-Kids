"""
BuildBot Kids picture-to-3D converter.

Runs on YOUR computer. A picture comes in, the open-source TripoSR model
turns it into a 3D model, and this program:
  * keeps the full-quality file on this computer, in models/<ID>/model.stl
  * gives the website only a low-detail preview to show the visitor

Start it with:   python server.py
Then open:       http://localhost:8000

Settings (optional environment variables):
  BBK_TRIPOSR_DIR   folder holding the TripoSR code      (default: ./TripoSR)
  BBK_MODELS_DIR    where finished models are saved      (default: ./models)
  BBK_DAILY_LIMIT   pictures per visitor per day         (default: 3)
  BBK_MAX_MB        biggest picture accepted, in MB      (default: 8)
  BBK_ORIGINS       websites allowed to use this server  (default: buildbotkids.com)
  BBK_PORT          port to listen on                    (default: 8000)
  BBK_FAKE=1        skip the AI and return a test shape, to check the plumbing
"""
import io
import json
import os
import re
import secrets
import sys
import threading
import time
from pathlib import Path

import numpy as np
import trimesh
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse
from PIL import Image

HERE = Path(__file__).resolve().parent
TRIPOSR_DIR = Path(os.environ.get("BBK_TRIPOSR_DIR", HERE / "TripoSR"))
MODELS_DIR = Path(os.environ.get("BBK_MODELS_DIR", HERE / "models"))
DAILY_LIMIT = int(os.environ.get("BBK_DAILY_LIMIT", "3"))
MAX_BYTES = int(float(os.environ.get("BBK_MAX_MB", "8")) * 1024 * 1024)
ORIGINS = [o.strip() for o in os.environ.get(
    "BBK_ORIGINS", "https://www.buildbotkids.com,https://buildbotkids.com").split(",") if o.strip()]
PORT = int(os.environ.get("BBK_PORT", "8000"))
FAKE = os.environ.get("BBK_FAKE") == "1"

FULL_DETAIL = 256      # detail of the file you print
PREVIEW_DETAIL = 96    # detail of the preview the visitor sees
ID_PATTERN = re.compile(r"^BBK-[A-HJ-NP-Z2-9]{6}$")
ID_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

app = FastAPI(title="BuildBot Kids converter")
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["GET", "POST"], allow_headers=["*"])

_gpu = threading.Lock()           # one picture at a time
_visits = {}                      # visitor -> times of today's conversions
_visits_lock = threading.Lock()
_ai = {}                          # the loaded model, filled on first use


def load_ai():
    """Load TripoSR once. The first run downloads the model (about 1.7 GB)."""
    if _ai:
        return _ai
    if not TRIPOSR_DIR.is_dir():
        raise RuntimeError(f"TripoSR folder not found at {TRIPOSR_DIR}. See README.md, step 3.")
    sys.path.insert(0, str(TRIPOSR_DIR))
    import rembg
    import torch
    from tsr.system import TSR
    from tsr.utils import remove_background, resize_foreground

    device = "cuda:0" if torch.cuda.is_available() else "cpu"
    print(f"[converter] loading TripoSR on {device} ...", flush=True)
    model = TSR.from_pretrained("stabilityai/TripoSR", config_name="config.yaml", weight_name="model.ckpt")
    model.renderer.set_chunk_size(8192)
    model.to(device)
    _ai.update(model=model, device=device, torch=torch, session=rembg.new_session(),
               remove_background=remove_background, resize_foreground=resize_foreground)
    print("[converter] model ready", flush=True)
    return _ai


def picture_to_meshes(image):
    """Return (full mesh, preview mesh) for one picture."""
    if FAKE:
        full = trimesh.creation.icosphere(subdivisions=4)
        full.apply_scale([1.0, 0.8, 1.3])
        return full, trimesh.creation.icosphere(subdivisions=2).apply_scale([1.0, 0.8, 1.3])
    ai = load_ai()
    cut = ai["remove_background"](image.convert("RGB"), ai["session"])
    cut = ai["resize_foreground"](cut, 0.85)
    arr = np.array(cut).astype(np.float32) / 255.0
    arr = arr[:, :, :3] * arr[:, :, 3:4] + (1 - arr[:, :, 3:4]) * 0.5
    ready = Image.fromarray((arr * 255.0).astype(np.uint8))
    with ai["torch"].no_grad():
        codes = ai["model"]([ready], device=ai["device"])

        def extract(detail):
            try:
                return ai["model"].extract_mesh(codes, resolution=detail)[0]
            except TypeError:      # newer TripoSR versions take a colour flag first
                return ai["model"].extract_mesh(codes, False, resolution=detail)[0]

        return extract(FULL_DETAIL), extract(PREVIEW_DETAIL)


def scale_for_printing(mesh, size_mm):
    """Sit the model on the print bed and make its longest side size_mm."""
    mesh = mesh.copy()
    longest = float(max(mesh.extents)) or 1.0
    mesh.apply_scale(size_mm / longest)
    mesh.apply_translation(-mesh.bounds[0])
    return mesh


def visitor_of(request):
    forwarded = request.headers.get("cf-connecting-ip") or request.headers.get("x-forwarded-for", "")
    return (forwarded.split(",")[0].strip() or (request.client.host if request.client else "unknown"))[:64]


def check_limit(visitor):
    now = time.time()
    with _visits_lock:
        recent = [t for t in _visits.get(visitor, []) if now - t < 86400]
        if len(recent) >= DAILY_LIMIT:
            raise HTTPException(429, f"You've made {DAILY_LIMIT} models today. Please come back tomorrow.")
        recent.append(now)
        _visits[visitor] = recent


@app.get("/api/health")
def health():
    return {"ok": True, "ai_loaded": bool(_ai) or FAKE, "daily_limit": DAILY_LIMIT}


@app.post("/api/convert")
def convert(request: Request, picture: UploadFile = File(...), size_mm: float = Form(80)):
    if not (picture.content_type or "").startswith("image/"):
        raise HTTPException(415, "Please upload a picture (JPG or PNG).")
    data = picture.file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise HTTPException(413, f"That picture is too big. The limit is {MAX_BYTES // (1024 * 1024)} MB.")
    try:
        image = Image.open(io.BytesIO(data))
        image.load()
    except Exception:
        raise HTTPException(400, "We couldn't open that picture. Try a different JPG or PNG.")
    image.thumbnail((1024, 1024))
    size_mm = min(200.0, max(30.0, float(size_mm)))

    check_limit(visitor_of(request))
    if not _gpu.acquire(timeout=180):
        raise HTTPException(503, "The converter is busy. Please try again in a minute.")
    try:
        started = time.time()
        full, preview = picture_to_meshes(image)
    except HTTPException:
        raise
    except Exception as err:
        print(f"[converter] failed: {err!r}", flush=True)
        raise HTTPException(500, "The converter couldn't make a model from that picture.")
    finally:
        _gpu.release()

    model_id = "BBK-" + "".join(secrets.choice(ID_ALPHABET) for _ in range(6))
    folder = MODELS_DIR / model_id
    folder.mkdir(parents=True, exist_ok=True)
    image.convert("RGB").save(folder / "picture.jpg", quality=90)
    full = scale_for_printing(full, size_mm)
    preview = scale_for_printing(preview, size_mm)
    full.export(folder / "model.stl")
    preview.export(folder / "preview.stl")
    info = {"id": model_id, "made": time.strftime("%Y-%m-%d %H:%M:%S"), "size_mm": [round(float(v), 1) for v in full.extents],
            "seconds": round(time.time() - started, 1), "triangles": int(len(full.faces))}
    (folder / "info.json").write_text(json.dumps(info, indent=2))
    print(f"[converter] {model_id} made in {info['seconds']} s -> {folder / 'model.stl'}", flush=True)
    return {"id": model_id, "preview": f"/api/preview/{model_id}", "size_mm": info["size_mm"]}


@app.get("/api/preview/{model_id}")
def preview(model_id: str):
    if not ID_PATTERN.match(model_id):
        raise HTTPException(404, "Not found.")
    path = MODELS_DIR / model_id / "preview.stl"
    if not path.is_file():
        raise HTTPException(404, "Not found.")
    return FileResponse(path, media_type="model/stl", headers={"Cache-Control": "no-store"})


@app.get("/", response_class=HTMLResponse)
def test_page():
    return (HERE / "test.html").read_text(encoding="utf-8")


if __name__ == "__main__":
    import uvicorn
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    print(f"[converter] models are saved in {MODELS_DIR}", flush=True)
    print(f"[converter] open http://localhost:{PORT} to try it", flush=True)
    uvicorn.run(app, host="127.0.0.1", port=PORT)
