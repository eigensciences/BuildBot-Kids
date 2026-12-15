/* ---------------------------------------------------------------
   BuildBot Kids: one script shared by every page.

   SHOP LISTINGS: edit the DEFAULTS list below. One entry per product:
   name, blurb, price ("$12"), was (old price, shown crossed out),
   img ("images/file.jpg"), collection (an id from COLLECTIONS),
   options (pictures the buyer can switch between), cta (button text)
   and pay (a Stripe Payment Link, which turns the button into Buy now).

   VIDEOS and PICTURES: edit the lists further down.
---------------------------------------------------------------- */
var COLLECTIONS = [
  { id: "new", title: "New This Season", blurb: "Fresh off the printer. Prices coming soon." },
  { id: "christmas-mugs", title: "Christmas Mugs", blurb: "Pick your mug, then choose your topping.", banner: "images/christmas-mugs-collection.jpg" },
  { id: "christmas", title: "Christmas & Seasonal", blurb: "Small festive prints for desks, shelves and stockings." },
  { id: "friends", title: "Cute Friends & Gifts", blurb: "Little characters that make easy gifts." },
  { id: "custom", title: "Made to Order", blurb: "Tell us what you want and we'll print it for you." }
];

var DEFAULTS = [
  { name: "Snowman Mug", blurb: "Smiling snowman mug with a candy-cane handle.", price: "$10", img: "images/shop-snowman-mug.jpg", collection: "christmas-mugs", category: "Christmas",
    options: [{ label: "Gingerbread man", img: "images/shop-snowman-mug.jpg" }, { label: "Whipped cream", img: "images/snowman-mug-whipped-cream.jpg" }, { label: "Chocolate chip cookie", img: "images/snowman-mug-cookie.jpg" }, { label: "Marshmallows", img: "images/snowman-mug-marshmallows.jpg" }, { label: "All four toppings", img: "images/snowman-mug-toppings.jpg", wide: true }, { label: "Topping set", img: "images/snowman-mug-set.jpg", wide: true }] },
  { name: "Stocking Mug", blurb: "Red Christmas stocking mug with a candy-cane handle.", price: "$10", img: "images/shop-stocking-mug.jpg", collection: "christmas-mugs", category: "Christmas",
    options: [{ label: "Gingerbread man", img: "images/shop-stocking-mug.jpg" }, { label: "Whipped cream", img: "images/stocking-mug-whipped-cream.jpg" }, { label: "Chocolate chip cookie", img: "images/stocking-mug-cookie.jpg" }, { label: "Marshmallows", img: "images/stocking-mug-marshmallows.jpg" }] },
  { name: "Santa Mug", blurb: "Santa mug with a red handle.", price: "$10", img: "images/shop-santa-mug.jpg", collection: "christmas-mugs", category: "Christmas",
    options: [{ label: "Gingerbread man", img: "images/shop-santa-mug.jpg" }, { label: "Whipped cream" }, { label: "Chocolate chip cookie" }, { label: "Marshmallows" }, { label: "Topping set", img: "images/santa-mug-set.jpg", wide: true }] },
  { name: "Christmas Tree Mug", blurb: "Green Christmas tree mug with a candy-cane handle.", price: "$10", img: "images/shop-christmas-tree-mug.jpg", collection: "christmas-mugs", category: "Christmas",
    options: [{ label: "Whipped cream", img: "images/shop-christmas-tree-mug.jpg" }, { label: "Marshmallows", img: "images/christmas-tree-mug-marshmallows.jpg" }, { label: "Chocolate chip cookie" }, { label: "Gingerbread man" }, { label: "Topping set", img: "images/christmas-tree-mug-set.jpg", wide: true }] },
  { name: "Snowman Cup", blurb: "Smiling snowman with a red scarf and a marshmallow top.", price: "$10", img: "images/shop-snowman-cup.jpg", collection: "christmas", category: "Christmas" },
  { name: "Ghost Cup", blurb: "White cup with a friendly ghost face.", price: "$10", img: "images/shop-ghost-cup.jpg", collection: "christmas", category: "Halloween" },
  { name: "Advent Calendar", blurb: "A 3D printed Advent calendar to count down to Christmas.", price: "Coming soon", tint: "#E8508F", cta: "Ask us", collection: "christmas", category: "Christmas" },
  { name: "Dino Egg", blurb: "A little green dinosaur peeking out of its egg.", price: "$10", img: "images/shop-dino-egg.jpg", collection: "friends", category: "Gifting" },
  { name: "Sleepy Bear", blurb: "A small bear with big eyes, lying down for a rest.", price: "$10", img: "images/shop-sleepy-bear.jpg", collection: "friends", category: "Gifting" },
  { name: "Golden Capybara", blurb: "A golden capybara stretched out flat.", price: "$10", img: "images/shop-golden-capybara.jpg", collection: "friends", category: "Gifting" },
  { name: "Smiley Coffee Cup", blurb: "A to-go cup with a gold sleeve and a happy face.", price: "$10", img: "images/shop-smiley-coffee-cup.jpg", collection: "friends", category: "Gifting" },
  { name: "Flower Vase", blurb: "A bunch of pink flowers in a round white vase.", price: "Price coming soon", cta: "Ask us", img: "images/shop-flower-vase.jpg", collection: "new", category: "Gifting" },
  { name: "Igloo", blurb: "A little white igloo with a doorway.", price: "Price coming soon", cta: "Ask us", img: "images/shop-igloo.jpg", collection: "new", category: "Gifting" },
  { name: "Lemon Slice Keychain", blurb: "A bright yellow lemon slice on a bead chain.", price: "Price coming soon", cta: "Ask us", img: "images/shop-lemon-keychain.jpg", collection: "new", category: "Gifting" },
  { name: "Teacher Name Pencil", blurb: "A pencil with a name spelled out in letter blocks. Tell us the name and the colors you would like.", price: "Price coming soon", cta: "Ask us", img: "images/shop-name-pencil.jpg", photos: ["images/name-pencil-green.jpg", "images/name-pencil-orange.jpg"], collection: "new", category: "Gifting" },
  { name: "Custom Keychains", blurb: "Your name, a shape or a little charm, printed in your color.", price: "Custom quote", cta: "Ask us", tint: "#E8508F", collection: "custom" },
  { name: "3D Puzzles", blurb: "Printed pieces that click together.", price: "Custom quote", cta: "Ask us", tint: "#18A9C4", collection: "custom" },
  { name: "Fidgets & Toys", blurb: "Wiggly, clicky toys that come off the printer ready to play.", price: "Custom quote", cta: "Ask us", tint: "#E8508F", collection: "custom" },
  { name: "Educational Models", blurb: "Models you can hold, made for learning and school projects.", price: "Custom quote", cta: "Ask us", tint: "#18A9C4", collection: "custom" }
];
var INSTAGRAM = "https://www.instagram.com/buildbotkids/";

function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}
function str(v, max) { return (typeof v === "string" ? v : "").slice(0, max); }
function safeTint(t) { return /^#[0-9A-Fa-f]{6}$/.test(t || "") ? t : "#E8508F"; }
function photoUrl(p) {
  if (typeof p.photo === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(p.photo)) return "/_blob/" + p.photo;
  if (typeof p.img === "string" && /^images\/[A-Za-z0-9_.-]+$/.test(p.img)) return p.img;
  return "";
}

function placeholder() {
  var soon = el("div", "soon");
  soon.innerHTML = '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="6" y="6" width="42" height="6" rx="3" fill="currentColor"/><rect x="8" y="10" width="5" height="34" rx="2.5" fill="currentColor"/><rect x="41" y="10" width="5" height="34" rx="2.5" fill="currentColor"/><path d="M22 12h10v8l-5 7-5-7z" fill="currentColor"/><rect x="4" y="42" width="46" height="6" rx="3" fill="currentColor"/></svg>';
  soon.appendChild(el("span", "", "Photo coming soon"));
  return soon;
}

/* A listing with a Stripe Payment Link in "pay" gets a Buy now button that opens Stripe's checkout. */
/* SHOP_PAY_LINK is one Stripe Payment Link used for every product that has a real price.
   Leave it "" to send buyers to Instagram instead. A product can still have its own link in "pay". */
var SHOP_PAY_LINK = "https://buy.stripe.com/dRmdR9c5cazicsv2lF04800";
function stripeLink(u) { return typeof u === "string" && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_\-\/]+$/.test(u) ? u : ""; }
function payUrl(p) { return stripeLink(p.pay) || (hasRealPrice(p) ? stripeLink(SHOP_PAY_LINK) : ""); }
/* The checkout link for one product, tagged with the product (and topping) so the order shows what was bought. */
function payHref(p, option) {
  var base = payUrl(p);
  if (!base) return "";
  var ref = slugOf(p) + (option ? "_" + slugOf({ name: option }) : "");
  return base + "?client_reference_id=" + encodeURIComponent(ref.slice(0, 200));
}

var grid = document.getElementById("shop-grid");
function slugOf(p) { return str(p.name, 60).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
function hasRealPrice(p) { return /^\$\d/.test(str(p.price, 24)); }
function TOPPINGS(p) { return (Array.isArray(p.options) ? p.options : []).filter(function (o) { return o && o.label && !/set$|^all /i.test(o.label); }); }

/* The row of option buttons. Picking one switches the picture when that option has its own. */
function optionButtons(p, name, onPick) {
  var opts = Array.isArray(p.options) ? p.options.filter(function (o) { return o && o.label; }) : [];
  if (opts.length < 2) return null;
  var box = el("div", "opts");
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Options for " + name);
  opts.forEach(function (o) {
    var b = el("button", "opt", str(o.label, 30));
    b.type = "button";
    b.setAttribute("aria-pressed", o.img && o.img === p.img ? "true" : "false");
    b.addEventListener("click", function () {
      box.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onPick(o);
    });
    box.appendChild(b);
  });
  return box;
}

/* One product card: picture, name, options, price, buttons. The picture and name open the product's own page. */
function productCard(p) {
  var name = str(p.name, 60) || "Untitled print";
  var pay = payUrl(p);
  var page = "product.html#" + slugOf(p);
  var card = el("article", "card product");
  var photo = el("a", "photo");
  photo.href = page;
  photo.setAttribute("aria-label", "See " + name);
  photo.style.setProperty("--tint", safeTint(p.tint));
  var url = photoUrl(p), img = null;
  if (url) {
    img = el("img");
    img.alt = name;
    img.loading = "lazy";
    img.addEventListener("error", function () { photo.textContent = ""; photo.appendChild(placeholder()); });
    img.src = url;
    photo.appendChild(img);
  } else {
    photo.appendChild(placeholder());
  }
  var body = el("div", "card-body");
  var h = el("h3"), link = el("a", "", name);
  link.href = page;
  h.appendChild(link);
  body.appendChild(h);
  body.appendChild(el("p", "", str(p.blurb, 200)));

  if (img) {
    var box = optionButtons(p, name, function (o) {
      if (!photoUrl(o)) return;
      img.src = photoUrl(o);
      img.alt = name + ", " + str(o.label, 30);
      img.classList.toggle("wide", !!o.wide);
    });
    if (box) body.appendChild(box);
  }

  var prices = el("div", "price-row");
  var price = str(p.price, 24);
  prices.appendChild(el("span", hasRealPrice(p) ? "price-now" : "price-now soon", price || "Price coming soon"));
  if (hasRealPrice(p) && p.was) prices.appendChild(el("s", "price-was", str(p.was, 24)));
  if (hasRealPrice(p)) prices.appendChild(el("span", "price-plus", "+ shipping & tax"));
  body.appendChild(prices);
  body.appendChild(el("p", "ship", "3D printed to order · Ships to your home"));
  var direct = pay && TOPPINGS(p).length < 2;
  var order = el("a", "btn primary small buy", direct ? "Buy now" : (TOPPINGS(p).length > 1 ? "Choose your topping" : "View details"));
  order.href = direct ? payHref(p) : page;
  if (direct) { order.target = "_blank"; order.rel = "noopener"; }
  body.appendChild(order);
  card.appendChild(photo);
  card.appendChild(body);
  return card;
}

/* Home page: a short row of featured products. */
if (grid) {
  var limit = parseInt(grid.dataset.limit, 10) || DEFAULTS.length;
  DEFAULTS.slice(0, limit).forEach(function (p) { grid.appendChild(productCard(p)); });
}

/* Shop page: every product, grouped into collections. */
(function () {
  var host = document.getElementById("shop-sections");
  var jump = document.getElementById("shop-jump");
  if (!host) return;
  COLLECTIONS.forEach(function (c) {
    var items = DEFAULTS.filter(function (p) { return p.collection === c.id; });
    if (!items.length) return;
    var sec = el("section", "shop-section");
    sec.id = "c-" + c.id;
    var head = el("div", "shop-section-head");
    head.appendChild(el("h2", "", c.title));
    if (c.blurb) head.appendChild(el("p", "", c.blurb));
    sec.appendChild(head);
    if (c.banner && photoUrl({ img: c.banner })) {
      var b = el("img", "shop-banner");
      b.src = c.banner;
      b.alt = c.title + " collection";
      b.loading = "lazy";
      sec.appendChild(b);
    }
    var g = el("div", "shop-grid");
    items.forEach(function (p) { g.appendChild(productCard(p)); });
    sec.appendChild(g);
    host.appendChild(sec);
    if (jump) {
      var a = el("a", "tab", c.title);
      a.href = "#c-" + c.id;
      jump.appendChild(a);
    }
  });
})();

/* Hero: draw an Advent calendar as printed layers, bottom to top, then its 24 doors. */
(function () {
  var g = document.getElementById("slice-layers");
  var doors = document.getElementById("slice-doors");
  if (!g || !doors) return;
  var NS = "http://www.w3.org/2000/svg", BODY = 22, ROOF = 11, N = BODY + ROOF, H = 5, GAP = 1.2, STEP = H + GAP, BASE = 262;
  for (var i = 0; i < N; i++) {
    var w = 100;
    if (i >= BODY) w = 110 - 100 * ((i - BODY) / (ROOF - 1));
    var r = document.createElementNS(NS, "rect");
    r.setAttribute("class", "layer");
    r.setAttribute("x", (180 - w).toFixed(1));
    r.setAttribute("y", (BASE - (i + 1) * STEP).toFixed(1));
    r.setAttribute("width", (2 * w).toFixed(1));
    r.setAttribute("height", H);
    r.setAttribute("rx", 2.5);
    r.setAttribute("opacity", i % 2 ? 0.78 : 1);
    r.style.animationDelay = (i * 45) + "ms";
    g.appendChild(r);
  }
  var COLS = 6, ROWS = 4, left = 88, top = BASE - BODY * STEP + 6, cw = 184 / COLS, ch = (BODY * STEP - 12) / ROWS, size = 23;
  for (var n = 0; n < COLS * ROWS; n++) {
    var cx = left + (n % COLS + 0.5) * cw, cy = top + (Math.floor(n / COLS) + 0.5) * ch;
    var d = document.createElementNS(NS, "g");
    d.setAttribute("class", "door");
    d.style.animationDelay = (N * 45 + n * 35) + "ms";
    var box = document.createElementNS(NS, "rect");
    box.setAttribute("x", (cx - size / 2).toFixed(1));
    box.setAttribute("y", (cy - size / 2).toFixed(1));
    box.setAttribute("width", size);
    box.setAttribute("height", size);
    box.setAttribute("rx", 4);
    var num = document.createElementNS(NS, "text");
    num.setAttribute("x", cx.toFixed(1));
    num.setAttribute("y", (cy + 0.5).toFixed(1));
    num.textContent = n + 1;
    d.appendChild(box);
    d.appendChild(num);
    doors.appendChild(d);
  }
  document.getElementById("layer-count").textContent = "Layer " + N + " of " + N;
})();

/* Christmas popup: shown once a day. */
(function () {
  var pop = document.getElementById("xmas-pop");
  if (!pop) return;
  /* Show it once a day per visitor, not on every visit. */
  var today = new Date().toISOString().slice(0, 10);
  try { if (localStorage.getItem("bbk-fund-pop") === today) { pop.hidden = true; return; } } catch (e) {}
  function close() {
    pop.hidden = true;
    document.removeEventListener("keydown", onKey);
    try { localStorage.setItem("bbk-fund-pop", today); } catch (e) {}
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  document.getElementById("xmas-x").addEventListener("click", close);
  document.getElementById("xmas-close").addEventListener("click", close);
  pop.addEventListener("click", function (e) { if (e.target === pop) close(); });
  document.addEventListener("keydown", onKey);
  try { document.getElementById("xmas-close").focus({ preventScroll: true }); } catch (e) {}
})();

var swatches = document.querySelectorAll(".swatch");
swatches.forEach(function (s) {
  s.addEventListener("click", function () {
    document.documentElement.style.setProperty("--bot", s.dataset.color);
    swatches.forEach(function (o) { o.setAttribute("aria-pressed", o === s ? "true" : "false"); });
  });
});

/* ---------------------------------------------------------------
   VIDEOS. One line per video:
   { title: "Printing a dragon", blurb: "Short description.", collection: "Print time-lapses", youtube: "VIDEO_ID" }
   poster: "videos/name.jpg" is the still picture shown before the video plays (optional).
   Use youtube: "the 11-character id from the YouTube link"
   or  file: "videos/name.mp4" for a video stored in the videos folder.
   HERO_VIDEO is the video on the home page, written the same way
   (a YouTube id or "videos/name.mp4"). Leave "" to show the drawing.
---------------------------------------------------------------- */
var HERO_VIDEO = "videos/timelapse-16.mp4";
var VIDEOS = [
  { title: "Fang the Fearsome Dragon", collection: "Print time-lapses", file: "videos/timelapse-17.mp4", poster: "videos/timelapse-17.jpg" },
  { title: "The Giggling Snowman Squad", collection: "Print time-lapses", file: "videos/timelapse-16.mp4", poster: "videos/timelapse-16.jpg" },
  { title: "Blaze the BuildBot Dragon", collection: "Print time-lapses", file: "videos/timelapse-15.mp4", poster: "videos/timelapse-15.jpg" },
  { title: "The Mighty Spartan", collection: "Print time-lapses", file: "videos/timelapse-01.mp4", poster: "videos/timelapse-01.jpg" },
  { title: "Twinkle Trees", collection: "Print time-lapses", file: "videos/timelapse-19.mp4", poster: "videos/timelapse-19.jpg" },
  { title: "Peppermint Treasure Boxes", collection: "Print time-lapses", file: "videos/timelapse-22.mp4", poster: "videos/timelapse-22.jpg" },
  { title: "The Cookie Crew", collection: "Print time-lapses", file: "videos/timelapse-21.mp4", poster: "videos/timelapse-21.jpg" },
  { title: "Holiday Mini Munchies", collection: "Print time-lapses", file: "videos/timelapse-20.mp4", poster: "videos/timelapse-20.jpg" },
  { title: "Big Blue Cup Crew", collection: "Print time-lapses", file: "videos/timelapse-03.mp4", poster: "videos/timelapse-03.jpg" },
  { title: "Red Rocket Cups", collection: "Print time-lapses", file: "videos/timelapse-04.mp4", poster: "videos/timelapse-04.jpg" },
  { title: "Bubbles the Blue Ornament", collection: "Print time-lapses", file: "videos/timelapse-24.mp4", poster: "videos/timelapse-24.jpg" },
  { title: "Rudy the Red Ornament", collection: "Print time-lapses", file: "videos/timelapse-25.mp4", poster: "videos/timelapse-25.jpg" },
  { title: "Stormy the Grey Ornament", collection: "Print time-lapses", file: "videos/timelapse-26.mp4", poster: "videos/timelapse-26.jpg" },
  { title: "Marvin the Macrophage", collection: "Print time-lapses", file: "videos/timelapse-28.mp4", poster: "videos/timelapse-28.jpg" },
  { title: "Red and Green Mystery Machine", collection: "Print time-lapses", file: "videos/timelapse-05.mp4", poster: "videos/timelapse-05.jpg" },
  { title: "Tiny Golden Hero", collection: "Print time-lapses", file: "videos/timelapse-02.mp4", poster: "videos/timelapse-02.jpg" },
  { title: "Nameplate for Apex Mayor Gilbert", collection: "Print time-lapses", file: "videos/timelapse-07.mp4", poster: "videos/timelapse-07.jpg" },
  { title: "Red and Black Power Badges", collection: "Print time-lapses", file: "videos/timelapse-13.mp4", poster: "videos/timelapse-13.jpg" },
  { title: "Blue Treasure Trays", collection: "Print time-lapses", file: "videos/timelapse-18.mp4", poster: "videos/timelapse-18.jpg" },
  { title: "Red Ring Parade", collection: "Print time-lapses", file: "videos/timelapse-23.mp4", poster: "videos/timelapse-23.jpg" },
  { title: "The Chocolate Ramp", collection: "Print time-lapses", file: "videos/timelapse-08.mp4", poster: "videos/timelapse-08.jpg" },
  { title: "The White Tower", collection: "Print time-lapses", file: "videos/timelapse-09.mp4", poster: "videos/timelapse-09.jpg" },
  { title: "Marvin the Macrophage, Take Two", collection: "Print time-lapses", file: "videos/timelapse-29.mp4", poster: "videos/timelapse-29.jpg" },
  { title: "Marvin the Macrophage, Take Three", collection: "Print time-lapses", file: "videos/timelapse-30.mp4", poster: "videos/timelapse-30.jpg" },
  { title: "Oops! The Print That Broke", collection: "Print time-lapses", file: "videos/timelapse-06.mp4", poster: "videos/timelapse-06.jpg" },
  { title: "Golden Anklet Charms", collection: "Print time-lapses", file: "videos/timelapse-10.mp4", poster: "videos/timelapse-10.jpg" },
  { title: "Andy the Antibody", collection: "Print time-lapses", file: "videos/timelapse-27.mp4", poster: "videos/timelapse-27.jpg" },
  { title: "White Panels", collection: "Print time-lapses", file: "videos/timelapse-11.mp4", poster: "videos/timelapse-11.jpg" },
  { title: "White Sign Panels", collection: "Print time-lapses", file: "videos/timelapse-12.mp4", poster: "videos/timelapse-12.jpg" },
  { title: "Mystic the Purple Dragon", collection: "Print time-lapses", file: "videos/timelapse-14.mp4", poster: "videos/timelapse-14.jpg" }
];
var VIDEO_PLACEHOLDERS = [
  { title: "Print time-lapses", blurb: "Watch a print grow from the first layer to the last.", tint: "#18A9C4" },
  { title: "Design demos", blurb: "See how an idea becomes a 3D model on screen.", tint: "#E8508F" },
  { title: "Finished prints", blurb: "A closer look at prints fresh off the printer.", tint: "#1FA971" }
];

function videoSource(v) {
  if (typeof v === "string") v = /^videos\//.test(v) ? { file: v } : { youtube: v };
  if (v && typeof v.youtube === "string" && /^[A-Za-z0-9_-]{11}$/.test(v.youtube)) return { kind: "youtube", url: "https://www.youtube-nocookie.com/embed/" + v.youtube };
  if (v && typeof v.file === "string" && /^videos\/[A-Za-z0-9_.-]+\.(mp4|webm)$/.test(v.file)) {
    var poster = typeof v.poster === "string" && /^videos\/[A-Za-z0-9_.-]+\.jpg$/.test(v.poster) ? v.poster : "";
    return { kind: "file", url: v.file, poster: poster };
  }
  return null;
}
function videoPlayer(src, title, cls) {
  var n;
  if (src.kind === "youtube") {
    n = el("iframe", cls);
    n.src = src.url;
    n.title = title;
    n.loading = "lazy";
    n.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    n.allowFullscreen = true;
  } else {
    n = el("video", cls);
    n.src = src.url;
    n.controls = true;
    n.preload = src.poster ? "none" : "metadata";
    if (src.poster) n.poster = src.poster;
    n.playsInline = true;
    n.setAttribute("aria-label", title);
  }
  return n;
}

(function () {
  var vgrid = document.getElementById("video-grid");
  if (!vgrid) return;
  var list = VIDEOS.filter(function (v) { return videoSource(v); });
  var soon = !list.length;
  if (soon) list = VIDEO_PLACEHOLDERS;
  var limit = parseInt(vgrid.dataset.limit, 10);
  if (limit) list = list.slice(0, limit);
  list.forEach(function (v) {
    var title = str(v.title, 80) || "BuildBot Kids video";
    var card = el("article", "vcard");
    if (soon) {
      var frame = el("div", "vframe");
      frame.style.setProperty("--tint", safeTint(v.tint));
      frame.innerHTML = '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="21" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19 15l13 8-13 8z" fill="currentColor"/></svg>';
      frame.appendChild(el("span", "", "Coming soon"));
      card.appendChild(frame);
    } else {
      card.appendChild(videoPlayer(videoSource(v), title, "vframe"));
    }
    var body = el("div", "vbody");
    if (!soon && v.collection) body.appendChild(el("p", "eyebrow", str(v.collection, 40)));
    body.appendChild(el("h3", "", title));
    if (v.blurb) body.appendChild(el("p", "", str(v.blurb, 200)));
    card.appendChild(body);
    vgrid.appendChild(card);
  });
})();

/* ---------------------------------------------------------------
   PICTURES page. One line per picture:
   { img: "images/dragon.jpg", caption: "Green dragon, 6 inches tall" }
---------------------------------------------------------------- */
var PICTURES = [
  { img: "images/christmas-mugs-collection.jpg", caption: "The Christmas mug collection: Stocking, Santa, Christmas Tree and Snowman" },
  { img: "images/snowman-mug-toppings.jpg", caption: "Snowman Mug: choose your topping" },
  { img: "images/snowman-mug-set.jpg", caption: "Snowman Mug with all four toppings" },
  { img: "images/santa-mug-set.jpg", caption: "Santa Mug with all four toppings" },
  { img: "images/christmas-tree-mug-set.jpg", caption: "Christmas Tree Mug with all four toppings" },
  { img: "images/snowman-mug-gingerbread.jpg", caption: "Snowman Mug with the gingerbread man topping" },
  { img: "images/snowman-mug-whipped-cream.jpg", caption: "Snowman Mug with the whipped cream topping" },
  { img: "images/snowman-mug-cookie.jpg", caption: "Snowman Mug with the chocolate chip cookie topping" },
  { img: "images/snowman-mug-marshmallows.jpg", caption: "Snowman Mug with the marshmallow topping" },
  { img: "images/christmas-tree-mug-marshmallows.jpg", caption: "Christmas Tree Mug with the marshmallow topping" },
  { img: "images/shop-snowman-cup.jpg", caption: "Snowman Cup" },
  { img: "images/shop-dino-egg.jpg", caption: "Dino Egg" },
  { img: "images/shop-sleepy-bear.jpg", caption: "Sleepy Bear" },
  { img: "images/shop-golden-capybara.jpg", caption: "Golden Capybara" },
  { img: "images/shop-smiley-coffee-cup.jpg", caption: "Smiley Coffee Cup" },
  { img: "images/shop-ghost-cup.jpg", caption: "Ghost Cup" },
  { img: "images/stocking-mug-gingerbread.jpg", caption: "Stocking Mug with the gingerbread man topping" },
  { img: "images/stocking-mug-whipped-cream.jpg", caption: "Stocking Mug with the whipped cream topping" },
  { img: "images/stocking-mug-cookie.jpg", caption: "Stocking Mug with the chocolate chip cookie topping" },
  { img: "images/stocking-mug-marshmallows.jpg", caption: "Stocking Mug with the marshmallow topping" }
];

(function () {
  var pgrid = document.getElementById("picture-grid");
  if (!pgrid) return;
  var list = PICTURES.filter(function (p) { return photoUrl(p); });
  if (!list.length) {
    ["#E8508F", "#18A9C4", "#1FA971", "#FFC93C"].forEach(function (tint) {
      var card = el("div", "card");
      var photo = el("div", "photo");
      photo.style.setProperty("--tint", tint);
      photo.style.borderBottom = "0";
      photo.appendChild(placeholder());
      card.appendChild(photo);
      pgrid.appendChild(card);
    });
    return;
  }
  list.forEach(function (p) {
    var fig = el("figure", "shot");
    var img = el("img");
    img.src = photoUrl(p);
    img.alt = str(p.caption, 160) || "A BuildBot Kids 3D print";
    img.loading = "lazy";
    fig.appendChild(img);
    if (p.caption) fig.appendChild(el("figcaption", "", str(p.caption, 160)));
    pgrid.appendChild(fig);
  });
})();

/* Home page: swap the drawing for the hero video when one is set. */
(function () {
  var box = document.getElementById("hero-media");
  var src = HERO_VIDEO ? videoSource(HERO_VIDEO) : null;
  if (!box || !src) return;
  box.textContent = "";
  var head = el("div", "printer-head");
  head.appendChild(el("span", "", "Print time-lapse"));
  head.appendChild(el("span", "", "The Giggling Snowman Squad"));
  box.appendChild(head);
  var player = videoPlayer(src, "A BuildBot Kids print time-lapse", "hero-video");
  if (src.kind === "file") { player.muted = true; player.loop = true; player.autoplay = true; player.preload = "auto"; }
  box.appendChild(player);
})();

/* Header: Menu button on small screens. */
(function () {
  var btn = document.getElementById("nav-toggle");
  var head = document.querySelector("header.site");
  if (!btn || !head) return;
  btn.addEventListener("click", function () {
    var open = head.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

/* Christmas snow (seasonal): gentle falling snow on every page. */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = document.createElement("canvas");
  c.id = "snow";
  c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  var ctx = c.getContext("2d"), w = 0, h = 0, flakes = [];
  function size() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    var want = Math.min(70, Math.round(w / 22));
    while (flakes.length < want) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1.5 + Math.random() * 2.5, v: 0.35 + Math.random() * 0.8, p: Math.random() * 6.3 });
    flakes.length = want;
  }
  window.addEventListener("resize", size);
  size();
  (function frame(t) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v;
      f.x += Math.sin((t || 0) / 1400 + f.p) * 0.35;
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.3);
      ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      ctx.strokeStyle = "rgba(130, 175, 200, 0.55)";
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
    }
    requestAnimationFrame(frame);
  })();
})();

/* ---------------------------------------------------------------
   PRODUCT PAGE (product.html#snowman-mug): one product with all of
   its pictures, its options, its price and the order button.
---------------------------------------------------------------- */
(function () {
  var host = document.getElementById("product-page");
  if (!host) return;

  function render() {
    var slug = (location.hash || "").replace(/^#/, "");
    var p = null;
    DEFAULTS.forEach(function (x) { if (slugOf(x) === slug) p = x; });
    host.textContent = "";
    if (!p) {
      var miss = el("div", "section-head");
      miss.appendChild(el("h1", "page-title", "We couldn't find that product"));
      var back = el("a", "btn primary", "Go to the shop");
      back.href = "shop.html";
      miss.appendChild(back);
      host.appendChild(miss);
      return;
    }
    var name = str(p.name, 60);
    var coll = null;
    COLLECTIONS.forEach(function (c) { if (c.id === p.collection) coll = c; });
    document.title = name + " | BuildBot Kids";

    var crumbs = el("nav", "crumbs");
    crumbs.setAttribute("aria-label", "Breadcrumb");
    var c1 = el("a", "", "Shop"); c1.href = "shop.html"; crumbs.appendChild(c1);
    if (coll) { crumbs.appendChild(el("span", "", "›")); var c2 = el("a", "", coll.title); c2.href = "shop.html#c-" + coll.id; crumbs.appendChild(c2); }
    crumbs.appendChild(el("span", "", "›"));
    crumbs.appendChild(el("span", "here", name));
    host.appendChild(crumbs);

    var pd = el("div", "pd");

    /* Pictures */
    var pics = [], seen = {};
    function addPic(o, label) { var u = photoUrl(o); if (u && !seen[u]) { seen[u] = 1; pics.push({ url: u, label: label, wide: !!o.wide }); } }
    addPic(p, name);
    (Array.isArray(p.options) ? p.options : []).forEach(function (o) { addPic(o, name + ", " + str(o.label, 30)); });
    (Array.isArray(p.photos) ? p.photos : []).forEach(function (u, k) { addPic({ img: u }, name + ", picture " + (k + 2)); });
    var gallery = el("div", "pd-gallery");
    var main = el("div", "pd-main");
    main.style.setProperty("--tint", safeTint(p.tint));
    var big = null, thumbs = el("div", "pd-thumbs");
    function showPic(k) {
      if (!big || !pics[k]) return;
      big.src = pics[k].url; big.alt = pics[k].label;
      thumbs.querySelectorAll("button").forEach(function (b, n) { b.setAttribute("aria-pressed", n === k ? "true" : "false"); });
    }
    if (pics.length) {
      big = el("img");
      big.src = pics[0].url; big.alt = pics[0].label;
      main.appendChild(big);
      if (pics.length > 1) pics.forEach(function (pic, k) {
        var b = el("button"); b.type = "button";
        b.setAttribute("aria-label", "Show picture " + (k + 1) + ": " + pic.label);
        b.setAttribute("aria-pressed", k === 0 ? "true" : "false");
        var t = el("img"); t.src = pic.url; t.alt = ""; t.loading = "lazy";
        b.appendChild(t);
        b.addEventListener("click", function () { showPic(k); });
        thumbs.appendChild(b);
      });
    } else {
      main.appendChild(placeholder());
    }
    gallery.appendChild(main);
    if (pics.length > 1) gallery.appendChild(thumbs);
    pd.appendChild(gallery);

    /* Details */
    var info = el("div", "pd-info");
    if (coll) info.appendChild(el("p", "eyebrow", coll.title));
    info.appendChild(el("h1", "page-title", name));
    var prices = el("div", "price-row");
    prices.appendChild(el("span", hasRealPrice(p) ? "price-now big" : "price-now soon", str(p.price, 24) || "Price coming soon"));
    if (hasRealPrice(p) && p.was) prices.appendChild(el("s", "price-was", str(p.was, 24)));
    info.appendChild(prices);
    if (hasRealPrice(p)) info.appendChild(el("p", "ship", "Shipping is $6 in the USA. Sales tax is added at checkout. Ordering from Canada? See our Shipping Policy in the footer."));
    info.appendChild(el("p", "ship", "Warning: choking hazard. Small parts. Not for children under 3 years. Keep away from high heat."));
    if (/\b(mug|cup)\b/i.test(str(p.name, 80))) info.appendChild(el("p", "ship", "Decorative item only. Not for food or drink."));
    info.appendChild(el("p", "pd-blurb", str(p.blurb, 300)));

    var chosen = "";
    var tops = TOPPINGS(p);
    if (tops.length > 1) {
      info.appendChild(el("h2", "pd-label", "Choose your topping"));
      var box = el("div", "opts");
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Topping");
      tops.forEach(function (o, n) {
        var b = el("button", "opt", str(o.label, 30));
        b.type = "button";
        b.setAttribute("aria-pressed", n === 0 ? "true" : "false");
        if (n === 0) chosen = o.label;
        b.addEventListener("click", function () {
          chosen = o.label;
          box.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          var u = photoUrl(o);
          if (u) pics.forEach(function (pic, k) { if (pic.url === u) showPic(k); });
          note.textContent = "Selected: " + chosen + (payUrl(p) ? "." : ". Tell us this topping when you order.");
          if (payUrl(p)) order.href = payHref(p, chosen);
        });
        box.appendChild(b);
      });
      info.appendChild(box);
      var note = el("p", "ship", "Selected: " + chosen + (payUrl(p) ? "." : ". Tell us this topping when you order."));
      info.appendChild(note);
    }

    var pay = payUrl(p);
    var order = el("a", "btn primary buy", pay ? "Buy now" : (str(p.cta, 16) || "Order on Instagram"));
    order.href = pay ? payHref(p, chosen) : INSTAGRAM;
    if (pay) { order.target = "_blank"; order.rel = "noopener"; }
    info.appendChild(order);
    var facts = el("ul", "pd-facts");
    ["3D printed to order", "Ships to your home", pay ? "Secure checkout" : "Message us on Instagram to order: tell us the item, the color and where to ship"].forEach(function (f) { facts.appendChild(el("li", "", f)); });
    info.appendChild(facts);
    pd.appendChild(info);
    host.appendChild(pd);

    /* More from the same collection */
    var more = DEFAULTS.filter(function (x) { return x !== p && x.collection === p.collection; }).slice(0, 4);
    if (more.length) {
      var sec = el("section", "shop-section");
      var head = el("div", "shop-section-head");
      head.appendChild(el("h2", "", "More from " + (coll ? coll.title : "the shop")));
      sec.appendChild(head);
      var g = el("div", "shop-grid");
      more.forEach(function (x) { g.appendChild(productCard(x)); });
      sec.appendChild(g);
      host.appendChild(sec);
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();
})();
