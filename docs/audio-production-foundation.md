# Game Asset Workshop — Audio production foundation
Approved 2026-12-27. Status: approved direction; no audio implementation or verification yet.

## Goal Box
Produce decent-quality, extremely lightweight game audio with minimal operator effort. iPad-first browser workflow; no mandatory desktop tools. AI handles technical production; user retains creative direction and voice performance. County and Crown is the first practical test project. Do not build a general-purpose audio workstation.

## Voice Studio
Record or import the user's performed dialogue (including English accent), preserve timing, expression and intelligibility, but transform vocal identity into a convincing fictional character. Investigate independent pitch and formant shifting, resonance/EQ, compression, optional noise reduction, automatic trimming and normalization. Avoid simple speed changes as a substitute for formant processing. Preserve original recording separately from processed output. Provide original/processed preview, reusable named character presets, and consistent game-ready export. First preset: expressive mature English royal advisor; exact sound determined by listening tests, not assumed. Later characters reuse the same pipeline. Prefer one-line recording and one-click preset/export; batch workflow only if justified.

## Music
Approved primary approach: AI composes original musical sequences as compact structured instructions (JSON or equivalent); workshop renders or previews them with a reusable instrument engine, and games can play the same instructions directly. Investigate Web Audio API synthesis and compact sampled instruments; compare sound, shared engine/sample cost, CPU, memory, startup and loop continuity with pre-rendered compressed audio. No full music editor unless testing demonstrates need. AI-generated recorded music is an alternative, not the default. Keep composition separate from instrument definitions and runtime; define versioned schema only after prototype evidence. Provide repeatable playback, tempo, note timing, instrument assignment, gain, loop boundaries and export as appropriate. No external service dependency required for playback.

### County and Crown musical brief
Original medieval-inspired pastoral music; recorder or ocarina melody over light lute-like plucked strings, two instruments at a time initially. Gentle, repetitive, unobtrusive; proposed 65–90 BPM, Dorian or Mixolydian modes, 30–90 second loops, no percussion or vocals initially. These are starting parameters, not rigid requirements. Avoid copying existing game soundtracks. Advisor dialogue should preserve comic personality and performance.

## Asset budget and compatibility
Initial estimates, not measured: mono speech at 32 kbps ~12 KB per 3 seconds, ~40 KB per 10 seconds, ~600 KB for fifty 3-second lines; music at 48 kbps ~180 KB per 30 seconds, ~360 KB per minute. Procedural sequences may be much smaller but include amortized instrument/runtime costs in comparison. Prefer compatible AAC/MP3 for rendered exports; evaluate Opus and actual browser encoding support. WAV may serve as intermediate, not default game delivery. Test Safari/iPad/iPhone audio unlock, recording permissions, import, playback, export and seamless loops; handle interruptions and unsupported codecs gracefully. Avoid clipping, audible loop clicks and excessive volume differences. Preserve editable sources and presets separately from game exports.

## Smallest meaningful increments
- A01: import/record, playback and export one short voice line; verify actual exported file on iPad.
- A02: compare pitch/formant processing candidates on the same performance; assess naturalness, changed identity, accent and intelligibility; verify real device performance and licensing.
- A03: save/reopen named advisor preset; apply consistently to multiple lines.
- A04: automate trimming, normalization and lightweight export; measure sizes and test actual game playback.
- M01: AI-compose original short two-instrument sequence; prototype playback and assess musical character.
- M02: compare procedural playback against compressed rendering, including total asset size, CPU, memory, compatibility and operator effort.
- M03: verify seamless loops and reusable composition instructions; decide whether a dedicated Music Studio is justified.

A01 is proposed first audio implementation increment; no implementation authorized by this documentation approval alone. Follow existing Goal Box, SMI, 90% success rule and operator-first workflow. Prefer established libraries with compatible licenses; record evidence and limitations. Keep Sprite Factory independent; retain existing verified workshop graphics capabilities without requiring further 3D development. Sound effects remain possible future scope, not committed implementation.
