# Course plan

Each lesson follows the same order: the problem, my first guess, where the guess goes wrong, the concept, an interactive example, building it into the app, and a quiz.

| # | Step in the project | The problem | Concept that solves it | Piece it adds |
|---|---|---|---|---|
| **A** | **Turning sound into numbers** (JavaScript, browser) | | | |
| 1 | Make the app hear the piano | The app has no access to sound | Microphone input, samples, sample rate, waveform | Listen button and live waveform |
| 2 | Name the note being played | A waveform doesn't say which key it is | Frequency, FFT, Hz to note number | Live "you are playing A4" label |
| 3 | Play a chord or a low note | The rule gives wrong notes | Harmonics, why rules fail | Rule-based detector, kept to compare against |
| 4 | Give a model useful input | Raw audio has no visible structure | Spectrogram, time frames | Scrolling spectrogram view |
| **B** | **Data** (Python, laptop) | | | |
| 5 | Get examples with correct answers | No labeled audio | Dataset, labels, MIDI, piano roll, synthetic data, MAESTRO | Script that makes labeled piano audio |
| 6 | Mark when notes start and end | One label per clip can't give durations | Onset, sustain, offset labels | Labels drawn over the spectrogram |
| 7 | Test fairly, with clean data | Testing on training music gives false scores; bad labels teach errors | Train/validation/test split, data leakage, data cleaning | Checked and split dataset |
| **C** | **The model** (Python, Colab) | | | |
| 8 | Map a spectrogram to 88 keys | Need a function with adjustable numbers | Neural network, layers, weights, convolution | Model code |
| 9 | Measure how wrong it is | The model needs one number to reduce | Binary cross-entropy, class imbalance | Loss function |
| 10 | Make it improve | Weights start random | Gradient descent, learning rate, batches, epochs | First trained model, loss curve |
| 11 | Judge the result | A useless model can score 96.6% accuracy | Threshold, precision, recall, F1 | Evaluation report vs the Lesson 3 rule |
| 12 | Stop it memorizing | Training score rises, validation score falls | Overfitting, early stopping, augmentation | Improved model |
| 13 | Make it work on my piano | My room and microphone sound different | Domain shift, real data, guided recording, fine-tuning | Model fine-tuned on my recordings |
| **D** | **Into the app** | | | |
| 14 | Run the model in the browser | Browsers can't run PyTorch | Export to ONNX, model size, inference | Model transcribes a recorded file |
| 15 | Run it live | Audio arrives in small pieces | Streaming, latency, context window | Live piano roll |
| 16 | Turn predictions into notes | Probabilities per frame are not notes | Onset/offset decoding | Notes with start and end times |
| 17 | Turn seconds into note values | 0.47 s is not "a quarter note" | Tempo, metronome, quantization, rests | Notes and rests as durations |
| 18 | Store the music as a score | A note list has no measures, clefs or ties | Score representation, MusicXML | MusicXML export |
| 19 | Draw the grand staff | Notes must appear on staff lines | Treble/bass split, VexFlow | **Finished app** |
| **E** | **Experiments** (after the app works) | | | |
| 20 | Try a pretrained encoder | Would MERT's features beat the spectrogram? | Pretrained encoders, transfer learning, speed vs accuracy | Measured comparison |
| 21 | Try a transformer | Would writing notes as tokens beat our model? | Transformers, tokens, cross-entropy | Measured comparison |
| 22 | Piano inside a full song | Drums and vocals confuse the model | Stem separation with Demucs | Song-to-sheet mode for files |
| 23 | Review | | Every concept, located in the finished app | |

## Change on 2026-12-08: jump to training

I asked to go straight to the training part. Lessons 1–3 are finished by Claude without lessons (Listen button, waveform, and later the rule-based detector, which is still needed as the score to beat in Lesson 11). The spectrogram (Lesson 4) is taught in short form at the start of Section B, because it is the model's input. New order: spectrogram (short), then Lesson 5 onward. Teaching style for Python: fewer code blanks, more running code and reading results, with me making the decisions.

## Decisions made during setup

- **Web app, not native mobile.** Browsers can use the microphone, and the same page runs on a phone.
- **Simple frame-based model first, experiments later.** A measured starting score is needed to tell whether MERT or a transformer actually helps.
- **Demucs is not in the live path.** Solo piano has nothing to separate, and separation adds delay.
- **MAESTRO from the official Magenta source,** not copies on Kaggle or Hugging Face. License is non-commercial.
- **Labels for my own piano come from a guided recording session,** because the piano has no MIDI or USB output.
