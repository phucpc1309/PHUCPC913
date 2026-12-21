# PHUC PC — QA report for this refinement

## Changes included

1. Homepage PC showcase images now use complete-image rendering:
   - `object-fit: contain`
   - centered positioning
   - no hover zoom that could clip image edges
   - taller desktop/mobile image frames
   - separate frame height for the wide X99 + X79 composition on narrow screens
2. Game preview uses the existing per-game `icon` paths from `js/data.js` and displays the real image only. No initial-letter or emoji substitute is shown when an asset fails.
3. PC Tà Đạo category has a category-only hardware note covering:
   - NVIDIA CMP 30HX / CMP 40HX
   - P104-100 / P106-100
   - Intel Xeon E5-1230 v5 as a modification/compatibility example
   - reminder to verify each configuration individually
4. Category classification keeps X99 first and additionally recognizes P106-100 and E5-1230 v5 for future Tà Đạo builds.

## Verified checks

- `node --check js/app.js`: passed
- `node --check js/data.js`: passed
- CSS parse errors: 0
- Duplicate HTML IDs: 0
- Existing configuration count: 28
- Existing parts count: 228
- Existing game entries: 19
- Unique original game image paths: 18 (Minecraft + Minecraft Shader share `images/minecraft.png`)
- Component-price table unchanged: yes
- Shopee-link table unchanged: yes
- Source configuration records unchanged: yes
- FPS database and fallback tables unchanged: yes
- Existing configuration metadata/parts unchanged: yes
- Existing category membership unchanged: yes
- Synthetic classification checks:
  - P106-100 -> Tà Đạo
  - CMP 40HX -> Tà Đạo
  - E5-1230 v5 -> Tà Đạo
  - X99 + P106-100 -> X99 (priority preserved)

The original GitHub repository's raw `images/` paths for the 18 unique game assets were checked and returned image files. Keep that existing repository folder when deploying.

## Test limitation

Automated browser navigation was attempted, but this environment blocks local browser access to the temporary localhost test server. Therefore, browser-level interaction and screenshot testing could not be completed here. Static syntax, data integrity, mapping, and CSS checks passed.

## Deployment note

The uploaded ZIP did not contain the old repository's full image directory. It includes the current category artwork and cat image, while the original game, Shopee, Zalo, and TikTok images remain in the user's existing GitHub `images/` folder. Merge the update into the repository; do not replace/delete the old `images/` folder.
