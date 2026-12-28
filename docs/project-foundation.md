# Game Asset Workshop — Living project foundation
Updated 2026-12-27 | Expanded asset foundation | Direction subject to revision

## Approved scope update — 2026-12-27
Game Asset Workshop is the approved project identity; repository rename is user-managed. Expand the Goal Box to lightweight game graphics and audio, with character voice production and AI-composed procedural music as approved development paths. See [Audio production foundation](audio-production-foundation.md) for authoritative audio requirements and A01–A04/M01–M03 gates. Existing graphics history and verified capabilities remain intact; further 3D work is deferred in favor of the new direction. The older graphics roadmap below is retained as historical context, not an active requirement to complete before audio research.

## Goal Box
Primary objective: reduce friction between human intent and attractive, consistent, reusable 2D game graphics. Enable human–AI collaboration through established browser tools, reusable assets, deterministic geometry and generative imagery where useful.
Final target: a unified workshop for objects, equipment, buildings, characters, animals, terrain, environments, sprites, animations and game scene composition. Use the simplest effective workflow, not technology for its own sake.
Requirements: iPad-first touch operation; clear embedded human instructions; AI-readable capability and export documentation; editable source projects distinct from game exports; compact transparent WebP and structured JSON where appropriate; repeatable output; no mandatory desktop software. Offline operation is not a priority.
Guardrails: not a general-purpose 3D modeler, illustration suite or game engine. Do not require all graphics to originate in 3D. Adopt before developing, adapt before rewriting, retain useful capabilities. No engine-wide commitment without evidence.

## Foundation and working method
- New repository game-graphics-workshop is independent; sprite-factory remains the working parts donor, not a migration target.
- Root index is a launcher; each studio owns its directory and dependencies. Introduce shared modules only when real reuse justifies them.
- Establish the smallest meaningful increment, test on actual iPad, inspect actual exports, record evidence and limitations, then advance. Preserve verified behavior. Apply the user's 90% success rule; propose more reliable alternatives when confidence is insufficient.
- Operator-first friction reduction: primary tasks should aim for under 30 seconds where practical; features must justify their complexity. Local ownership of source and exported files remains valuable even without an offline requirement.
- Prefer existing software and libraries, evaluate license and dependencies before adoption. Maintain upstream attribution. Do not infer capability from a library name or documentation alone.
- Human instructions belong in the UI; repository documentation is primarily for AI and development continuity. Distinguish verified, implemented but untested, proposed, and deferred. Suggest enhancements when a useful capability is absent. Do not silently invent schemas or change established goals.
- The Goal Box and roadmap are living references, not rigid constraints. Revise with user approval when evidence or needs change.

## Workshop capability map
| Studio | Purpose | Status |
|---|---|---|
| Model Rendering Studio | Import models, pose, camera, lighting, render static sprites and named animation atlases | R02a tested; W01 relocation requires regression test |
| Model Construction Studio | Assemble geometry and modular assets, precise placement, reusable GLB assemblies | Candidate; 3D Map Creator first investigation |
| Environment Studio | Terrain, settlements and landscapes | Candidate; Open World Builder investigation |
| Sprite Studio | Image processing, background removal, edge cleanup, cropping, cockpit/window cutouts, WebP | Existing Sprite Factory donor; not yet ported |
| Animation Studio | Individual image frames, alignment, onion skin, playback and export | Existing donor; retain non-3D workflow |
| Scene Editor | Layered scenes, hotspots, editable projects, placement JSON, reusable visual locations | Existing donor; retain semantics, evaluate enhancements |
| Asset Library | Reusable models, components and artwork with provenance | Proposed; evaluate Kenney, Quaternius and other packs |
| Voice Studio | Record, transform, preset and export character dialogue | Approved; A01 proposed |
| Music production | AI composition and lightweight procedural playback | Approved research; dedicated studio conditional |
| Sound effects | Other game audio | Future consideration |

## Development history and evidence
- Sprite Factory baseline: main image load, processing, WebP export and offline reload passed; individual animation loading, alignment, onion skin and speed passed. Offline subsequently deprioritized. Existing scene editor separates editable project files from game placement JSON; preserve that distinction.
- Research: geometry-based rendering can avoid inconsistent generative animation frames. Prior direct SVG construction and generated sprite sheets were unreliable for spacing and consistency. Consider constraint-based kitbashing, reusable connection points, placement validation; not implemented. Three.js and Babylon.js remain options; no universal engine selection.
- F01-A: adopted MIT glb2sprite as renderer foundation. Native file picker and built-in Khronos fox loader added after original drag/drop failed on iPad. Fox load/manipulation, static render, animation and multi-clip PNG/JSON export passed. Manual import of another model remains unverified.
- R01: static, animation, advanced modes tested at 1, 9 and 13 frames respectively. Advanced mode retained to preserve original features. Sweep, tilt and recoloring not separately regression-tested.
- R02: direct static WebP, WebP atlas + JSON, individual WebP frames ZIP and original PNG + JSON ZIP. Native canvas WebP failed on iPad; R02a reused Sprite Factory's jsquash WebAssembly fallback. User uploads and prior inspection confirmed static WebP, 25-frame atlas and 25 individual WebP files with metadata, alpha and consistent dimensions. Browser encoder uses quality 95 and network-loaded fallback. Actual game playback and original Animation Studio compatibility not yet verified.
- W01: relocate renderer unchanged apart from home navigation; root launcher links only to available studio. Planned studios displayed as noninteractive status entries. Verify deployment and regression before acceptance.

## Current direction and gates
1. W01 — workshop launcher, modular foundation, living documentation; verify home/studio navigation and R02a render/export regression.
2. R03 — editable project save/restore; investigate embedding or referencing model, external assets, pose, camera, lighting, materials, visibility, clips and settings. Verify actual reopen; do not promise unsupported formats.
3. R04 — game-ready JSON and integration; inspect donor schemas, validate named clips, coordinates, loop/FPS, playback and individual frame interoperability.
4. R05 — interface refinement: mode-relevant controls, touch ergonomics, clear instructions, correct stale loading status, simplify exports.
5. R06 — final renderer functional verification, including native import of a different model and advanced feature regressions.
6. F01-B — resume construction only after renderer is practical. Evaluate MIT 3D Map Creator (Vite build, GLB export, native picker; animation export limitation and touch usability unverified), then Open World Builder (AGPL license implications, terrain/content packs; GLB export unverified). Test industrial water processor: primitives, materials, snapping, grouping, editable reopen, GLB export and renderer import. Evaluate existing asset libraries before custom construction.
7. Later: assess environment, sprite, animation and scene tools capability-by-capability (retain/enhance/replace/introduce), then integrate where actual game needs justify it.

## Acceptance and open issues
Visual quality, real game usefulness, repeatability, touch usability, editable save/reopen, performance, license compatibility, WebP/JSON interoperability and regression checks. Test real assets such as industrial equipment, barn, terrain, chicken animation, cockpit and civilian character as appropriate. No claim of full workshop readiness. Current outstanding: stale loading text, mode clutter, manual model import, advanced regressions, editable renderer projects, game playback and donor interoperability. W01 runtime verification pending.

## W01 acceptance — 2026-11-28
User verified all five checks: W01 home screen, studio launch, fox loading/rendering, direct WebP export and return navigation. W01 is complete; this acceptance supersedes earlier pending status. R03 is next. Preserve a clear distinction between editable project saves and finished game exports. Investigate self-contained model/supporting asset persistence and settings restoration before implementation.


## R03a acceptance — 2026-11-28
User verified project creation and all five restoration checks: model restored without original file selection, camera angle restored, Animation mode restored, Walk and Run selected and Survey unselected, and rendering works normally. R03a is accepted for the tested embedded-animation fox workflow. Separate imported animations and attached props remain unsupported and saves with them are blocked. Individual lighting/material/visibility/pose restoration and other model formats have not been independently verified. R03b is next, followed by broader R03c verification. Interface refinement should clearly distinguish editable project ZIPs from game graphics ZIPs; user initially selected the latter during testing.

## A01 implementation — 2026-12-27
Native Voice Studio at `voice-studio/index.html` and A01 launcher identity/link committed. Records via getUserMedia/MediaRecorder, requests mono and 32 kbps (browser may override), prefers audio/mp4 then WebM/Opus, imports audio, previews, displays duration/size/type, exports original bytes via blob download. No upload, dependencies, effects or transcoding. Clips are session-only; export before replacement/closing. Source readback confirms studio, launcher and return links and preserved renderer link. Physical Safari recording, permission denial, playback, actual export and renderer regression remain pending; no runtime test claimed. A02 waits for A01 acceptance.

## A01 acceptance — 2026-12-27
All nine user iPad checks passed: A01 identity, studio launch, microphone, clear playback, second recording, playable export, reimport/playback, return navigation, existing renderer. Physical acceptance confirms deployed behavior; supersedes pending status. Actual bitrate/codec and permission denial not independently measured. A01 accepted. A02 bounded voice transformation comparison next, subject to approval. Repository renamed game-assets-workshop.

## A02 experimental prototype — 2026-12-27
Approved PSOLA-style candidate implemented in voice-studio/psola.js and integrated in A02 launcher/studio. Autocorrelation pitch estimate, approximate pitch marks and overlap-add, experimental grain resampling for formant change (not independently validated), simple tone filter, duration-preserving output buffer, mono WAV export, 30-second processing limit. Original recording/export retained. No external dependency. Source committed; attempted synthetic execution via connector runtime failed because dynamic import is unsupported. No DSP runtime, deployment or listening verification claimed. Physical tests must assess pitch/formant independently, intelligibility, accent, timing, artifacts, export and A01 regressions. WAV intermediate only; compressed output deferred. Do not promote algorithm as proven until evidence supports it.

## A02 listening evaluation — 2026-12-27
Operator tested prototype and reported no significant audible change. Primary vocal-identity acceptance criterion not met; A02 not accepted. Individual controls, settings and export not separately confirmed. Root cause not established. Preserve accepted A01 workflow; investigate objective pitch/formant measurements and established speech-processing alternatives before tuning or replacing candidate. Do not promote current experimental DSP as proven.
