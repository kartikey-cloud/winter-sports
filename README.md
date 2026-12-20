# Winter Sports invite

**Live:** https://kartikey-cloud.github.io/winter-sports/

GitHub Pages serves the invitation from the root of `main`. Set the two ISO timestamps in `invite.js` once the match schedule is confirmed. The venue, address and directions link are in `index.html`.

## Scroll animation

- `press.js` draws the opening poster with the same athlete used for the spike. It also draws the lightning strokes during takeoff and contact.
- `player.js` projects an articulated 3D player onto a transparent canvas. The rig is derived from `classic.html`. The ankles support the weight of the crouch while the hips and upper back rotate separately. The trailing ankle has a separate recovery path. Takeoff occurs at 0.453 and the palm meets the ball at 0.65 on the pose timeline.
- `rally.js` maps scroll position to pose and camera motion. The pace curve accelerates the jump and slows the swing. The camera follows the midpoint between the eyes on its own scroll clock, then pulls back for contact. The page uses the same ball image from the opening poster through the spike and bounce. The final rotation aligns the white panel with the accessible match information in the HTML.
- `style.css` keeps the action on the page and shows the poster and invitation in normal reading order when reduced motion is enabled. No video or frame sequence is loaded.

To check changes, scroll in both directions and test the match details link on desktop and mobile. Update the asset query strings in `index.html` when publishing changed assets.

The earlier versions remain at `classic.html` and `v2/`. Font licenses are in `assets/`.

Copyright © 2026 kartikey-cloud. All rights reserved. No permission is granted to copy, modify or redistribute any part of this site without the author's written permission.
