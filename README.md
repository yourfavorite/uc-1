# Unit Converter 1

A small unit converter for phones. Two big numbers fill the screen: tap either one to type, and the other updates as you go.

**[Open UC-1](https://yourfavorite.github.io/uc-1/)**

## Modes

Switch modes with the dropdown in the top right.

- **mm / in**: inches can be typed as decimals or fractions, down to 1/64.
- **g / lb.oz**: tap the top-left label to switch between grams and kilograms.

You can also drag or flick the ruler. Grab the top half to snap to whole mm or grams, or the bottom half for 1/16 in or 0.1 oz.

Your mode and last values are saved on your device.

## Install

UC-1 works offline once it has loaded. To use it like an app, open the link on your phone and choose **Add to Home Screen**.

## Development

It's plain HTML, CSS and JavaScript with no dependencies or build step. Nearly everything is in `index.html`; `sw.js` handles offline use.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Pushing to `main` publishes to GitHub Pages.

## Credits

Set in [Geist](https://github.com/vercel/geist-font); see `geist-LICENSE.txt` for its license.
