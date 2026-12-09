HER LITTLE UNIVERSE — FIXED PHOTO DISPLAY VERSION

WHAT WAS FIXED
- Added a visible photo collection below the category buttons, so photographs appear even if WebGL/3D texture loading has a problem.
- Made photo paths resolve relative to the website location.
- Added fallback textures if a photo cannot load in the 3D scenes.
- Fixed the missing photo6.jpg reference by reusing an existing supplied image.
- Added image error handling and accessible image labels.

HOW TO RUN
1. Extract the complete her-little-universe folder.
2. Open a terminal inside that folder.
3. Run: python -m http.server 8000
4. Open: http://localhost:8000

IMPORTANT
Do not open index.html by double-clicking it. Run it through a local web server so browsers can load local images and scripts reliably.

ADDING YOUR OWN PHOTOS
1. Copy your photographs into the images folder.
2. Open js/photos.js.
3. Add or update entries in window.PHOTOS using paths such as images/my-photo.jpg.
4. Keep the filename and extension exactly the same as the actual file.

An internet connection is needed for the externally hosted Three.js, GSAP and Google Fonts libraries.


PHOTO REPLACEMENT / OLD IMAGE STILL SHOWING
- Replace the file inside this project's images folder, keeping the exact filename and extension (for example images/photo1.jpg).
- The updated js/photos.js adds a fresh cache-busting query value on each page load. This makes the browser request the latest image across the 3D gallery and other photo sections.
- Save the image in VS Code, then hard-refresh Chrome with Ctrl+Shift+R.
- Make sure you are running the server from this extracted project folder, not another older copy.
- If you changed the extension (for example .png instead of .jpg), update the matching src entry in js/photos.js too.
