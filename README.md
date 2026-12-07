# Piano to Sheet

A learning project: learning how to train an AI model by building a web app that listens to a piano and writes the music on a grand staff in real time.

**The finished app:** press **Listen**, play the piano, and each note appears on the grand staff after you release it, with the correct pitch and length. Silences appear as rests. Chords appear as chords.

## How this repo is organized

| Folder | What is in it |
|---|---|
| `app/` | The web app (JavaScript), which runs in a desktop or phone browser |
| `training/` | Python code for building the dataset and training the model |
| `notes/` | One file per lesson: what was learned, my answers, and quiz results |
| `PLAN.md` | The full course plan |
| `PROGRESS.md` | Which lessons are done, and what the app can do so far |

## Setup

- Laptop: M1 MacBook Pro, 8 GB RAM (app and small experiments)
- Training on GPU: Google Colab first, Modal for longer runs
- Instrument: digital piano, recorded through a microphone
- Data: synthetic audio made from MAESTRO MIDI files, then real MAESTRO audio, then my own guided recordings
