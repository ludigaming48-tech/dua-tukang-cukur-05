# Theme packs — adapting the kit to a new story theme
The reference style (round white heads, thick ink outline, saturated toon world, always-moving camera) stays fixed. What changes per theme:
| Layer | Where | What a theme adds |
|---|---|---|
| Characters | `engine/chars*/charparts.ts` (LOOKS, SHAPES, Who) | new ids, hats (`hatStripe` for striped caps; kinds fedora/cloche/cap/boater/bowler/tophat), colours. Edit BOTH `chars` and `chars_full`. A face-colour beat = a second id with another `skin` (e.g. `bossRage`, purple) swapped in `stage.ts`. |
| Set + props | `engine/kits/<theme>/` | one file, flat `lookToon` materials, canvas-painted text, pure function of the frame. Example: `kits/bakery/bakery.tsx`. |
| Light / palette | `videos/<id>/look.ts` | `TOD` per beat (`day`/`golden`), `INTERIOR.shots` for lamp-lit rooms. |
| Camera | `videos/<id>/takes.ts` | one continuous take per beat, keys as fractions of the shot, whips on location changes. |
| Rules | `references/03` | measured: ~1 hard cut, ~77–87 % of frames with camera motion, 3.4–5 s per shot, caption at ~70 % height, −14 LUFS. |

Packs in this kit
- **Downtown 1930s / grocery** (original) — cart, parking meter.
- **Bakery** (`kits/bakery`) — slicer, loaves, pile, flames, boards. Story: `videos/02_sliced_bread`.
- **Railroad cast** (characters only, `engineer boss bossRage tycoon clerk conductor` + `bowler`/`tophat` hats). The rail / canyon / locomotive SET is NOT built yet.

Known engine gaps vs the measured reference: no dissolve between shots (reference has ~13 short dissolves; we use whips), no lens flare, no per-face rage tint other than the `bossRage` swap.
