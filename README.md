# CASTLGLIDE website package

A static product concept page inspired by the supplied reference image. It includes the 3D model, material finish controls, three camera views, three animation controls, play-all playback, three hotspot annotations, and an AR entry button.

## Files

- \`index.html\` — page structure and Model Viewer component
- \`styles.css\` — responsive product-page styling
- \`script.js\` — variant, view, forward/reverse animation, hotspot, and demo basket controls
- \`DVEa2.glb\` — your exported model with embedded textures, variants, and animations

The page uses the Model Viewer 4.4.0 browser component from Google's CDN. An internet connection is needed for the component script.

## Run locally with XAMPP

1. Extract this folder into XAMPP's \`htdocs\` folder, for example:
   \`C:\xampp\htdocs\CASTLGLIDE_Web\`
2. Open XAMPP Control Panel and click **Start** beside **Apache**.
3. In a browser, open:
   \`http://localhost/CASTLGLIDE_Web/\`
4. To stop the local server, click **Stop** beside Apache.

Keep \`DVEa2.glb\` in the same folder as \`index.html\`.

## Submit with GitHub Pages

1. Create a GitHub repository for the assignment.
2. Upload all four files from this folder to the repository's root. Keep their names and relative locations.
3. In the repository, open **Settings → Pages**.
4. Set deployment to the \`main\` branch and \`/(root)\`, then save.
5. Wait for GitHub Pages to publish, then open the Pages URL and check it on desktop and mobile.
6. Submit that published URL in your LMS.

The model file is about 2.6 MB, which is within GitHub's normal per-file limit. Do not rename it unless you also update the \`src\` in \`index.html\`.

## Animation behavior

- Clicking an animation button plays it forward once and holds its final pose.
- Clicking the same animation again plays it backward to its starting pose.
- Clicking **Play all** plays the three clips in order. Clicking **Play all** again plays the sequence in reverse order and direction.
- Clicking a different animation starts that clip forward from its first frame.

## Important finishing notes

- The hotspot coordinates and preset camera angles are starter values. Adjust them after previewing the model in the browser.
- The **Add to basket** and **Experience in store** buttons are demo interactions; no checkout or booking service is connected.
- This is an independent student concept for Castlery, not affiliated with or endorsed by Castlery.
- For mobile AR, the browser/device must support one of the AR modes. Test on an iOS or Android device before submission.

