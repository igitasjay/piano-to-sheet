# Lesson 1: Microphone input and the waveform

## The problem
The app needs to hear the piano, but a computer can only store numbers.

## My first guess
1. How does sound become numbers? First answer: "no idea". With choices: picked **C**, the pressure reading written down again and again at short, regular intervals. **Correct.**
2. How many numbers per second for C8 (4,186 Hz)? First answer: "no idea". After a re-explanation: **2 looks per movement, so about 8,372 per second.** Close: the idea of needing at least 2 is right.

## Where the guess went wrong
- Exactly 2 looks per movement can land on two zero points and show silence. You need **more than** 2.
- Too few looks give a **wrong lower sound** (aliasing): a 5,000 Hz sound sampled 8,000 times per second looks like a 3,000 Hz sound.
- A piano note also has harmonics above its main frequency, and people hear up to about 20,000 Hz.

## The concept
- **Frequency**: up-and-down movements per second, in hertz (Hz). A4 = 440 Hz.
- **Sample**: one pressure reading, a number from -1 to +1 in the browser.
- **Sample rate**: samples per second. The Mac microphone uses 48,000.
- **Rule**: sample rate must be more than twice the highest frequency. Half the sample rate is the highest frequency a recording can hold.
- **Waveform**: samples drawn as a line over time.
- The model will use 16,000 samples per second: it keeps up to 8,000 Hz, which covers every key's main frequency (max 4,186 Hz), with a third of the data.
