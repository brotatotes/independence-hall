# Independence Hall · A virtual visit

Two spaces in Philadelphia’s Pennsylvania State House: the Central Hall and the Assembly Room. Walk through the carved east doorway, past the gate and up the central aisle. Look back from the presiding chair, then compare the north windows with a photograph made during restoration.

## Visit locally

From the project root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open <http://127.0.0.1:8000/>. No build or package installation is required. Use a modern browser with WebGL 2, ES modules and import maps. Serve over HTTP rather than opening the file directly. The scene, photographs, comparison plates, scripts and styles are local. Only following reference links leaves the site.

- **Walk:** W/A/S/D, or ↑ and ↓. Drag to look; ← and → turn, Q and E tilt. R or the circular arrow returns to the entrance view. On touchscreens, move with the lower-left pad and drag elsewhere with a second finger to look.
- **Guide:** Five viewpoints, with text, citations and an optional Listen button if the browser offers a local English voice. No narration starts automatically. The question mark opens visitor notes, sources and an optional switch for synthesized footsteps on supported browsers.
- **Plan:** Follow the red arrow or choose a stop. North is up. Escape closes panels. The gray screens at adjoining openings mark the limits of this visit.
- **Compare:** Choose either room. The original HABS scan and a still made with the walk’s renderer appear side by side. Select Overlay to adjust the opacity of the model with the slider or arrow keys. Close to keep walking from the same spot.

## Evidence and limits

See [the survey register](SOURCES.md) for printed dimensions, estimates, photographic credits, and differences between the 1959 photographs and measured elevations. This is not an exact reconstruction of 1776 or a model of the entire building. Ornament is simplified. Paint, daylight, views through glass, and furniture placement are interpreted. The level walking surface and approximate collision envelopes keep visitors off the dais and out of furniture. Eye height is 1.65 m. There is no automatic camera motion. The renderer reduces resolution while moving and can simplify curves and lighting on slow GPUs. Software rendering can be particularly slow.

## Check the work

With Node.js 24, run `npm test` for plan spans, clearance of the built geometry, viewpoint and collision tests, two-way traversal, and photographic projection checks. In a browser, try crossing the threshold in both directions, walking into a desk, tracing the floor plan while turning, and checking the sash centres with Overlay. Repeat in touch emulation and after rotating the viewport.

If the model changes, regenerate both stills. From the local visit’s browser console, use `await (await import('./src/main.js')).photograph('hall')` and repeat with `'assembly'`. Each returns a WebP data URL at twice the scan dimensions. Save its decoded image to `plates/hall.webp` or `plates/assembly.webp`, respectively, and check both overlays against the unmodified JPEGs.

## Credits

- Historic American Buildings Survey, PA-1430, Library of Congress, Prints & Photographs Division. Photographs 40 and 75 by Jack E. Boucher, February 1959. See [sources and reuse notes](SOURCES.md). Historical interpretation also draws on the National Park Service.
- The local Three.js r186 modules retain their [MIT license](vendor/LICENSE). No third-party furniture, building models, audio samples or font files are bundled.
