# BuildBot Kids picture-to-3D converter

This program runs on your own computer. It takes a picture and uses the open-source
**TripoSR** model to build a 3D model from it.

- The full-quality file stays on your computer: `models/<ID>/model.stl`
- The website only ever receives a low-detail preview to show the visitor
- Each visitor is limited to 3 pictures a day

Everything except the AI step has been tested. The AI step could not be tested where
this was written (no graphics card there), so expect to fix a snag or two on first run.

## What you need

- A Windows PC, ideally with an **NVIDIA graphics card** with 6 GB of memory or more.
  Without one it still runs, but each model can take minutes instead of seconds.
- About 10 GB of free disk space
- An internet connection for the installation

## Step 1: Install the tools (once)

1. **Python 3.10 or 3.11** from https://www.python.org/downloads/
   During installation, tick **Add Python to PATH**.
2. **Git** from https://git-scm.com/download/win
3. **Microsoft C++ Build Tools** from https://visualstudio.microsoft.com/visual-cpp-build-tools/
   Choose "Desktop development with C++". One part of TripoSR needs it to install.

## Step 2: Put this folder on your computer

Copy the `converter` folder somewhere simple, such as `C:\buildbot\converter`.

## Step 3: Install TripoSR (once)

Open **Command Prompt**, then run these lines one at a time:

```
cd C:\buildbot\converter
python -m venv venv
venv\Scripts\activate
git clone https://github.com/VAST-AI-Research/TripoSR
```

Install PyTorch. With an NVIDIA card, get the exact command for your card from
https://pytorch.org/get-started/locally/ (choose Windows, Pip, CUDA). It looks like:

```
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
```

Then install the rest:

```
pip install --upgrade setuptools
pip install -r TripoSR\requirements.txt
pip install -r requirements-server.txt
```

## Step 4: Start the converter

Double-click **start.bat** (or run `python server.py` in the same Command Prompt).

You should see:

```
[converter] open http://localhost:8000 to try it
```

## Step 5: Try it

1. Open http://localhost:8000 in your browser.
2. Choose a picture of one object on a plain background and press **Make 3D model**.
3. The first model is slow: the AI downloads itself (about 1.7 GB) and loads.
4. When it finishes you get a Model ID such as `BBK-7F3K2A`.
5. Open `models\BBK-7F3K2A\model.stl` in Bambu Studio to see and print it.

## If something goes wrong

| What you see | What to do |
|---|---|
| `TripoSR folder not found` | Step 3 was not run inside the converter folder. |
| An error mentioning `torchmcubes` | Run `pip uninstall torchmcubes`, then `pip install git+https://github.com/tatsy/torchmcubes.git` |
| `CUDA out of memory` | Close other programs using the graphics card, or open `server.py` and lower `FULL_DETAIL` from 256 to 192. |
| It works but is very slow | PyTorch was installed without CUDA. Redo the PyTorch line in Step 3. |
| The model lies on its side in Bambu Studio | Use Bambu Studio's "Lay on face" tool, and tell Claude so the converter can be corrected. |

To check the program without the AI, run `set BBK_FAKE=1` before `python server.py`.
It then returns a test shape for any picture.

## Connecting it to the website (later)

The website can only reach this program through a public, secure (https) address.
That needs a tunnel tool running on this computer. Set this up after Step 5 works,
then give Claude the address so the 3D Maker page can be connected.

The computer must stay on, with this program running, for the 3D Maker to work.

## Settings

Set these before starting, for example `set BBK_DAILY_LIMIT=5`:

| Setting | Meaning | Default |
|---|---|---|
| `BBK_DAILY_LIMIT` | Pictures per visitor per day | 3 |
| `BBK_MAX_MB` | Biggest picture accepted | 8 |
| `BBK_MODELS_DIR` | Where models are saved | `models` |
| `BBK_ORIGINS` | Websites allowed to use the converter | buildbotkids.com |
| `BBK_PORT` | Port number | 8000 |

## Licence note

TripoSR is published under the MIT licence, which allows commercial use.
