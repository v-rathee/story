FOR SIMRAN  —  A cinematic birthday website
============================================

Made by Vishal. Nine years, one story.


WHAT THIS IS
------------
A single, self-contained website. No installing, no coding, no "build" step.
Just upload this whole folder to GitHub and turn on GitHub Pages. Done.


HOW TO PUT IT ONLINE (step by step)
-----------------------------------
1. Go to https://github.com and sign in (create a free account if needed).

2. Click the "+" at the top right  ->  "New repository".
   - Repository name: anything, e.g.  our-story
   - Set it to "Public".
   - Click "Create repository".

3. On the new repo page, click "uploading an existing file".
   - Drag EVERYTHING inside this Game2 folder into the browser
     (index.html, styles.css, main.js, the "assets" folder, the "data" folder).
   - Scroll down and click "Commit changes".

4. Open the repo "Settings" tab  ->  "Pages" (left sidebar).
   - Under "Source", choose "Deploy from a branch".
   - Branch: "main",  Folder: "/ (root)".  Click "Save".

5. Wait about a minute, refresh the page. GitHub shows a link like:
   https://YOUR-USERNAME.github.io/our-story/
   That is your live website. Share it with Simran. :)


HOW TO CHANGE THE WORDS OR PHOTOS
---------------------------------
Everything you'd want to edit lives in ONE file:  data/story.js
- To change any text, edit the lines inside the quotes.
- To swap a photo, drop a new image into assets/photos and update the
  filename in data/story.js.
The photos currently used are in  assets/photos/  (renamed for clarity).


THE MUSIC
---------
Background music is  assets/audio/romance.mp3
It plays after the first click/tap (browsers block instant autoplay).
There's a music button at the bottom-right to turn it on/off.

To use YOUR OWN song instead: replace assets/audio/romance.mp3 with your
file (keep the same name), or update the src in index.html.

Music credit (required by its free licence):
"Reawakening" by Kevin MacLeod (incompetech.com), licensed under
Creative Commons: By Attribution 4.0. https://creativecommons.org/licenses/by/4.0/


TESTING ON YOUR COMPUTER FIRST
------------------------------
Just double-click index.html to open it in your browser.
(Photos and animations all work locally too.)


With love,
Vishal
