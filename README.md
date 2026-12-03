# BuildBot Kids

Website for BuildBot Kids: 3D printing, creativity, design and STEM.

Live at [www.buildbotkids.com](https://www.buildbotkids.com) · Instagram: [@buildbotkids](https://www.instagram.com/buildbotkids/)

## How the site is put together

| File | What it is |
|---|---|
| `index.html` | Home page |
| `shop.html` | Shop now |
| `product.html` | One product's own page, for example `product.html#snowman-mug` |
| `pictures.html` | Old Pictures address; forwards to the shop |
| `videos.html` | Video collection |
| `make.html` | 3D Maker: shows a picture as a 3D preview in the browser (no download) |
| `custom.html` | Custom prints, print your own design, picture to 3D print |
| `community.html` | Giving back to the community |
| `about.html` | About and contact |
| `css/site.css` | Styles shared by every page |
| `js/maker.js` | The 3D Maker's code. `ORDER_EMAIL` at the top is where orders are sent |
| `js/site.js` | Shop listings, videos and pictures lists, shared script |
| `images/` | Photos and the logo |
| `videos/` | Video files (optional; YouTube links also work) |

## Adding a shop listing

Open `js/site.js` and find `var DEFAULTS = [`. Each line is one listing:

```js
{ name: "Custom Keychains", blurb: "Short description.", price: "$5", img: "images/keychain.jpg", tint: "#E8508F", category: "Gifting" },
```

- `price`: leave `""` to show "Message for price"
- `img`: a photo in `images/`. Leave it out to show the placeholder
- `category`: `"Christmas"`, `"Halloween"` or `"Gifting"`
- `cta`: button text. Leave it out for "Order"
- `pay`: a Stripe Payment Link (`"https://buy.stripe.com/..."`). With it, the button becomes "Buy now"

## Adding a video

In `js/site.js`, add a line to `var VIDEOS = [`:

```js
{ title: "Printing a dragon", blurb: "Short description.", collection: "Print time-lapses", youtube: "VIDEO_ID" },
```

Use `youtube` with the 11-character id from the YouTube link, or `file: "videos/name.mp4"`.
`HERO_VIDEO` sets the video on the home page the same way.

## Adding a picture

In `js/site.js`, add a line to `var PICTURES = [`:

```js
{ img: "images/dragon.jpg", caption: "Green dragon" },
```

## Payments and domain

Payments run on Stripe Payment Links. No Stripe keys or passwords go in this repository.
The `CNAME` file holds the site's address. Do not delete it.
