# PREETI — Grand Interactive Proposal 🌿

This is a pure HTML/CSS/JavaScript interactive proposal site designed for GitHub Pages.

## What is included

### Slide 1 — The entrance
A magical green night scene introduces **PREETI** with a glowing heart and her name.

### Slide 2 — The invitation
"Are you ready, Preeti?" with a large animated heart.

### Slide 3 — Five reasons
Five large floating balloons can be tapped/clicked. Each reveals a personal reason.

### Slide 4 — Gifts
Three animated gift boxes reveal surprise messages.

### Slide 5 — The letter
The envelope opens in a full-screen overlay. The complete letter is typed out character by character rather than appearing all at once.

### Slide 6 — Grand proposal
A CSS teddy bear holds a bouquet and an animated ring while fireworks run in the background. YES and NO are both available.

### Slide 7 — Ending
A glowing final message and celebration screen.

## Files

```text
index.html
style.css
script.js
assets/
  music.mp3   <-- add your own MP3 here
```

## Add music

Put a music file in:

`assets/music.mp3`

The site is intentionally not shipped with copyrighted music. Use music you have permission to use.

Because modern browsers generally block autoplay with sound, the site starts music after the first user interaction. The round `♪` button also controls music.

## GitHub Pages — exact steps

1. Go to GitHub and create a new repository.
2. Upload:
   - `index.html`
   - `style.css`
   - `script.js`
   - the `assets` folder
3. Put your music at `assets/music.mp3`.
4. Commit the files.
5. Open your repository's **Settings**.
6. Open **Pages**.
7. Under **Build and deployment**, choose:
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`
8. Save.
9. Wait for the deployment to finish.
10. Open the Pages address on the phone/browser where Preeti will see it.

## Change the five reasons

In `index.html`, find the five elements containing `data-message`.

Example:

```html
<button class="balloon b1"
  data-message="You have a heart full of warmth and kindness.">01</button>
```

Replace the text inside `data-message`.

## Change gift messages

Find the three `data-gift` attributes in `index.html`.

## Change the proposal text

The final proposal is inside the `final-slide` section in `index.html`.

## Change the letter

The letter is stored in `script.js` inside:

```js
const letterText = `...`;
```

You can replace everything inside the backticks with another message.

## Change the green theme

At the top of `style.css`:

```css
:root{
  --green:#a9f5c8;
  --green2:#67d99e;
  --mint:#d9ffe9;
}
```

The current palette is a dark emerald night with soft baby-green light.

## Run it on your computer

The easiest way is simply to open `index.html`.

If your browser behaves differently with local audio, run a local server from this folder:

```bash
python -m http.server
```

Then visit:

`http://localhost:8000`

## No photos required

There is no photo upload/gallery in this version. The visual experience is entirely animated.

## No birthday theme

There is no cake, birthday date, or birthday section. It is a romantic proposal-style presentation centered on Preeti.
