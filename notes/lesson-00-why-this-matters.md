# Lesson 0: Why this matters

## Training a model
Training means showing the computer many examples with the correct answers, so it adjusts its internal numbers until its answers match. It is needed when the problem cannot be solved with rules written by hand.

## Why rules fail for piano
- A piano note does not produce one frequency. A4 produces 440 Hz and also 880, 1320, 1760 Hz and higher. These are **harmonics**.
- C4's third harmonic (785 Hz) and G4's second harmonic (784 Hz) are almost the same. When both notes are played, "the loudest frequency is the note" gives wrong answers.

## Two mistakes to avoid
1. **Trusting accuracy.** A piano has 88 keys and usually about 3 are sounding. A model that always says "no key pressed" is right for 85 of 88 keys: 96.6% accuracy, and useless. (Lesson 11)
2. **Overfitting.** A model can work on its training music and fail on new music or a different piano. (Lessons 7, 12, 13)

## Notes on the advice received
- Cross-entropy loss: yes. Binary cross-entropy for 88 yes/no answers.
- Clean dataset: yes. Wrong labels teach wrong answers.
- MERT (95 million weights) and transformers: tested as experiments after a simple model works, to compare against a measured score.
- Demucs: for separating piano from a full song, not needed for solo piano.
- MusicXML: export format for the finished score.
