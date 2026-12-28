# A02a corrective investigation
2026-12-27. A02 operator reported insufficient audible change. A01 accepted.
## Measurements
Executed a manually copied transform function from repository voice-studio/psola.js in Node 22, with 2 seconds of 24 kHz 120 Hz sine at amplitude 0.2. FFT of central second with Hann window: requested semitones -6,-3,0,+3,+6; expected Hz 84.9,100.9,120,142.7,169.7; dominant measured 87,103,120,146,173. Residual original frequency and additional harmonics observed in some settings. Pitch moves but is biased; not proof of speech quality.
Synthetic harmonic vowel proxy: harmonics of 120 Hz, Gaussian amplitude envelopes centered 720 Hz (sigma 100) and 1560 Hz (sigma 140, gain .7), sum scaled .07, 40 harmonics. Neutral pitch, formant ratios .8,1,1.2. Dominant FFT peaks in bands 400–1050 and 1100–2100 Hz: 600/1200, 720/1560, 840/1800. Spectral peaks move; these are not validated speech formant estimates. No actual user audio available.
Code inspection: approximate lag selection accepts improvements only above .025, which can select a lag short of true period; absolute-peak marks can alternate phase; dry signal blended into low-weight regions. These are plausible artifact sources, not proven causes of operator result.
## Reference candidates
- https://www.mdw.ac.at/mrm/iasbs/sines-tools/ — university browser pitch/formant shifter, phase vocoder and F0 tracking; independent control with unchanged duration. Reference listening test before integration.
- https://github.com/Voice-Lab/VoiceLab — documented Praat resampling plus PSOLA pitch/time correction.
- https://audio.js.org/package/shift/ — JS PSOLA, LPC, formant and phase vocoder candidates; license, maturity and actual package behavior require verification.
- https://www.jsdelivr.com/package/npm/praat-wasm — GPL-3.0-or-later; browser Praat candidate, larger tooling footprint may be acceptable for workshop only, not game runtime.
## Next
Compare same short recording with neutral, moderate and pronounced settings in reference implementation, then select candidate based on identity, intelligibility, timing and operator effort. Do not integrate unverified dependencies. No new runtime changes in this investigation. No need to ship DSP with games; only rendered clips. A02 remains unaccepted.
