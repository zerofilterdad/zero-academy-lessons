# ZA-003: Create and verify a local transcript from your own video

Original Zero Academy lesson | Version 1.0 | Last verified 2026-11-17

Course: ZA-FOUNDATIONS | Difficulty: Beginner | Estimated time: 90 minutes | Device: Windows computer

Evidence status: DOCUMENTED. DOCUMENTED installation and commands checked against existing official-source research. No Windows install, model benchmark, offline run or transcript outcome is claimed observed by this lesson author.

## What you will accomplish

- Create an isolated local transcription lab without altering an existing project.
- Extract a maximum 60-second audio sample and transcribe on CPU.
- Review names, silence and subtitle timing against the recording.
- Preserve raw output, corrections and a reproducible test record.

## Plain-English explanation

Transcription turns recorded speech into text. FFmpeg prepares the audio, and Whisper predicts the spoken words. Your ears still decide whether the output is accurate. At the end you should have raw text and subtitle files, a corrected transcript, and a test note saying what actually worked. Start with one minute of clean speech before attempting an entire stream.

## Technical explanation

FFmpeg decodes the selected media stream and writes a mono 16 kHz WAV derivative. Whisper’s base.en model performs English automatic speech recognition on CPU, generating text and timestamped outputs. A Python virtual environment isolates packages. Model inference is not a guarantee of correctness: silence, game sounds and overlapping speech can cause omissions or hallucinated text. A successful process exit is technical evidence, not editorial acceptance.

## Requirements and cost

Prerequisites: ZA-001, ZA-002.

Software: Supported 64-bit Windows PC; Python install manager and Python 3.11; PowerShell; FFmpeg Windows build from a provider linked by FFmpeg; PyTorch CPU package; openai-whisper; A short recording you have permission to process.

Supported systems: Windows 10/11 with compatible Python and package builds.

No required software subscription or API key. Initial downloads use internet and storage; CPU work uses hardware/electricity. Allow several GB as a planning allowance; measure actual versions and downloads. No GPU setup is required.

## Terms you need

- **ASR**: Automatic speech recognition: software predicting text from speech.
- **Virtual environment**: A separate Python package folder for one project.
- **Dependency**: A software package another package needs.
- **CPU**: The general processor used here to avoid GPU setup.
- **Model**: Downloaded learned parameters used to make predictions.
- **WAV**: An audio file format used here for the controlled sample.
- **Subtitle**: Text with timing information for playback alongside media.
- **PATH**: A list of folders the shell searches for command executables.
- **Checksum**: A fingerprint used to compare file bytes with a published value.
- **Hallucination**: Text produced by a model that is not supported by the actual input.

## Visual walkthrough

![Sequential lesson workflow](../../assets/diagrams/ZA-003.svg)

This original schematic shows the flow. It is not a screenshot of a tested installation.

## Guided implementation

### 1. Prepare an owned sample and a fresh lab

Choose a roughly 60-second recording you own or have permission to process. Use clear speech, a few seconds of silence and no private conversation. In Windows Start type PowerShell and open it. Enter the block below one line at a time. If Whisper-01 already contains work, use Whisper-02 consistently instead.

```powershell
$transcriptionLab = Join-Path $env:USERPROFILE 'ZA-Labs\Whisper-01'
New-Item -ItemType Directory -Force -Path $transcriptionLab | Out-Null
Set-Location $transcriptionLab
New-Item -ItemType Directory -Force -Path input,output,models,tools,records | Out-Null
Get-Location
```

Expected result: A lab path ending ZA-Labs/Whisper-01 with input, output, models, tools and records folders.

Checkpoint: Get-Location prints the new lab, not an existing production repository.

Recovery: If you are in the wrong folder, close that terminal and start again. Do not delete an existing folder to make room.

### 2. Install or select the documented Python runtime

Open https://www.python.org/downloads/. Use the Windows Python install manager, opening its MSIX and choosing Install, or the Store route linked from official Python documentation. Close and reopen PowerShell after installation. Run the block below to return to the lab and select Python 3.11. This version is a documented starting point, not a promise that all future dependency releases remain compatible.

```powershell
Set-Location (Join-Path $env:USERPROFILE 'ZA-Labs\Whisper-01')
pymanager install 3.11
py -V:3.11 --version
```

Expected result: Python 3.11.x is printed.

Checkpoint: The actual version is recorded in notes.

Recovery: If pymanager is unavailable, confirm installation and consult the official Windows guide. Do not uninstall other project runtimes.

### 3. Create an isolated Python environment

Run the following lines. The explicit .venv executable avoids changing PowerShell’s script execution policy or activating a global environment.

```powershell
py -V:3.11 -m venv .venv
& .\.venv\Scripts\python.exe -m pip --version
& .\.venv\Scripts\python.exe -m pip install --upgrade pip
```

Expected result: pip reports a path inside this lab’s .venv; its upgrade completes.

Checkpoint: The displayed pip path contains this lab and .venv.

Recovery: If Python cannot create the environment, stop and retain the error. Do not install these packages into another project to work around it.

### 4. Download and verify FFmpeg

Open https://ffmpeg.org/download.html. Under Windows EXE Files follow its gyan.dev link. Under release builds select ffmpeg-release-essentials.zip, then save the matching .sha256 value. In File Explorer open Downloads, right-click the ZIP and choose Extract All. In the lab’s tools folder create ffmpeg, then copy the extracted bin folder into it. The final path must be tools/ffmpeg/bin/ffmpeg.exe, with ffprobe.exe beside it. Preserve the build license and identifier in records. These particular gyan builds are GPLv3, not simply LGPL-only. Run the command below against your actual ZIP filename.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath "$env:USERPROFILE\Downloads\ffmpeg-release-essentials.zip"
```

Expected result: The SHA256 value can be compared character by character with the provider’s matching checksum.

Checkpoint: Both executables exist and the ZIP hash matches the published value. A match detects byte mismatch relative to that value, not a guarantee that a publisher is uncompromised.

Recovery: A checksum mismatch fails the download check. Stop, confirm that the checksum belongs to the same ZIP, and obtain a fresh download from the official linked provider.

### 5. Use the lab’s FFmpeg for this terminal only

Enter the block below. It temporarily prepends the lab bin directory to this PowerShell session’s PATH. Closing this terminal removes that session change.

```powershell
$ffmpegLabBin = Join-Path (Get-Location) 'tools\ffmpeg\bin'
Test-Path (Join-Path $ffmpegLabBin 'ffmpeg.exe')
$env:Path = "$ffmpegLabBin;$env:Path"
Get-Command ffmpeg | Select-Object Source
ffmpeg -version
```

Expected result: True, an executable source inside your lab, and an FFmpeg version/build description.

Checkpoint: Get-Command points to the intended lab executable.

Recovery: If Test-Path is False, inspect for an extra nested extracted folder. Do not add an unverified directory to global PATH.

### 6. Install CPU transcription packages

Use the official PyTorch CPU index first, then the openai-whisper package from the normal package registry. Run each line and check for failure before continuing. No OpenAI API key is used for this local method.

```powershell
& .\.venv\Scripts\python.exe -m pip install torch --index-url https://download.pytorch.org/whl/cpu
& .\.venv\Scripts\python.exe -m pip install openai-whisper
& .\.venv\Scripts\python.exe -m pip check
& .\.venv\Scripts\whisper.exe --help
```

Expected result: Installations finish, pip check reports no broken requirements, and Whisper help lists command options.

Checkpoint: Record actual package versions only after installation succeeds.

Recovery: If no compatible build exists, use the official PyTorch selector for Windows, Pip, Python and CPU. Do not download an unofficial wheel or random compiler bundle.

### 7. Record versions and copy the sample

Run the version-record commands below. In File Explorer copy the sample into the lab’s input folder and name the copy sample.mp4. Use View > Show > File name extensions to check its extension. Renaming another format .mp4 does not convert it. Play the file and confirm that the intended speech is audible.

```powershell
& .\.venv\Scripts\python.exe -m pip freeze | Out-File -Encoding utf8 .\records\requirements-observed.txt
ffmpeg -version | Out-File -Encoding utf8 .\records\ffmpeg-version.txt
```

Expected result: Version records are saved and input/sample.mp4 is a playable copy.

Checkpoint: The original recording remains untouched and contains no private conversation for this exercise.

Recovery: If the video is another format, use its real filename in commands or ask for format-specific guidance; do not fake the extension.

### 8. Extract no more than one minute

Run the command below. -n refuses overwrites; -i selects the source; -t 60 limits duration; -vn removes video; -ac 1 chooses mono; -ar 16000 chooses the sample rate. Listen to the new WAV once.

```powershell
ffmpeg -n -i .\input\sample.mp4 -t 60 -vn -ac 1 -ar 16000 .\input\sample-60s.wav
```

Expected result: A derivative input/sample-60s.wav containing the intended speech, no longer than the selected first minute.

Checkpoint: You hear speech rather than only game audio or silence.

Recovery: If the wrong track was selected, inspect ffprobe -hide_banner .\input\sample.mp4 and ask an engineer to choose the intended audio stream. Use a fresh filename for retries.

### 9. Run Whisper on CPU

Enter the single command below as one line. The first run downloads the model; later runs can reuse it. base.en is English-only. cpu avoids GPU setup, fp16 False chooses compatible precision, and all requests the available output formats. Do not start GPU tuning during this lesson.

```powershell
& .\.venv\Scripts\whisper.exe .\input\sample-60s.wav --model base.en --model_dir .\models --device cpu --fp16 False --language English --task transcribe --output_format all --output_dir .\output\test-01
```

Expected result: Whisper creates nonempty text and timed output files under output/test-01. No exact transcript or processing speed is promised.

Checkpoint: The process completes and its output corresponds to the audio you selected.

Recovery: If the CPU run is very slow, finish or stop it safely, then try tiny.en in a new output directory and compare accuracy. A dependency or decode failure requires preserving the error before retrying.

### 10. Inspect raw output and correct it

List the output files and open the text file. Listen to the entire minute while reading it. Count missing, substituted and added words. Pay special attention to names, profanity, technical terms and silence. Keep raw output unchanged and save corrections into a separate corrected text file using Notepad File > Save As, UTF-8. Open a timed subtitle output and compare its timing against playback.

```powershell
Get-ChildItem .\output\test-01
notepad .\output\test-01\sample-60s.txt
```

Expected result: Raw files plus a separately corrected transcript, with known errors recorded.

Checkpoint: Silence did not produce accepted invented speech; important words and timing were reviewed manually.

Recovery: Fluent but incorrect text fails editorial acceptance. Trim a copied sample or compare another model in a fresh output directory; do not silently replace evidence of the original run.

### 11. Create a reproducible test record

Open Notepad, write date, input filename/duration, model, Python/FFmpeg/package versions, elapsed time, output files, correction count, timing result and pass/fail reason. Save as records/test-01.txt. If you want to claim offline operation, after all required downloads disconnect the network and repeat using a fresh output directory; record the actual outcome.

Expected result: A record distinguishes installation success, inference success and editorial acceptance.

Checkpoint: Pass requires real outputs, content correspondence, manual correction, acceptable timing and an unchanged original.

Recovery: If any check fails, record failure honestly and name the next diagnostic. Do not mark the lesson practically complete from the quiz alone.

### 12. Apply one small result to a clip

Choose one usable sentence from the corrected transcript and record its source time range, a draft clip title and one caption. Keep it as a draft. Any future clip or streaming tool integration requires current schema inspection, independent review and owner approval. No automatic upload or publishing occurs in this lesson. Back up corrected text and test records; keep private media out of unintended cloud-sync folders.

Expected result: A small evidence-linked draft that can later support clip work.

Checkpoint: The source time range is traceable and nothing was published.

Recovery: If the clip includes third-party material or another person, settle media rights and consent separately before distribution.

## Common mistakes

- **Pasting an API key into a local setup**: This method requires no API key. Stop if an unrelated installer asks for one.
- **Overwriting the original video**: Work on a copy, retain -n for FFmpeg, and use fresh output names.
- **Trusting every predicted word**: Compare the full sample with the audio and keep corrections separate.
- **Changing global execution policy**: Use the explicit .venv executable shown here; activation is unnecessary.
- **Bundling an FFmpeg binary commercially without license review**: Inspect the exact build’s license, source obligations and codecs before software distribution.

## Troubleshooting

- **FFmpeg not recognized**. Check: Does Get-Command ffmpeg point to the lab bin? Recovery: Repeat this session’s PATH block; check nested folders.
- **WAV has no speech**. Check: Is the correct audio stream selected? Recovery: Listen to the source and inspect ffprobe; ask an engineer to map the intended stream.
- **Whisper executable missing**. Check: Did installation finish inside this .venv? Recovery: Use its explicit python.exe pip and retain install errors.
- **Rust/tiktoken build error**. Check: Are supported Python architecture and package builds available? Recovery: Confirm official compatibility before installing build tools.
- **Repeated invented speech in silence**. Check: Does the audio contain silence, noise or music? Recovery: Reject those words; trim a copied sample and compare a fresh run.
- **Poor proper names**. Check: Were actual words audible and manually checked? Recovery: Correct against the recording; vocabulary prompts require their own accuracy test.
- **Outputs already exist**. Check: Are you reusing an earlier output directory? Recovery: Use test-02 or another unique directory and preserve prior results.
- **Python >>> prompt appears**. Check: Are you in the Python interpreter instead of PowerShell? Recovery: Enter exit(), return to PS, and then run shell commands.

## Practice assignment

Process one owned 60-second sample. Submit a private test note, a raw transcript, a corrected transcript and one time-ranged clip idea. Record time spent on installation and correction separately. Do not upload private media to the Academy or a cloud model for this exercise.

## Practical challenge

Transcribe a second copied gameplay passage into a new directory. Compare its correction rate and review minutes with the clean sample. Explain whether a caption service would save time after manual correction. If valuing labor at $25/hour, a $50 pilot with two hours of labor has zero contribution before fees, tax and support.

## Real-world applications

- Clip editing: create source-linked text and clip candidate time ranges.
- Voice assistants: learn the difference between speech recognition and trustworthy interpretation.
- Streaming tools: prepare a draft caption without an automatic publishing connection.

## Five-question knowledge check

1. Why use a Python virtual environment?

   A. It makes model predictions always correct
   B. It isolates this lab’s packages from other projects
   C. It guarantees every download is safe
   D. It removes all storage costs

2. What does FFmpeg -n do in this lesson?

   A. Deletes the input after conversion
   B. Refuses to overwrite an existing output
   C. Uploads the sample
   D. Selects a GPU

3. Whisper produces fluent text during silence. What is the right response?

   A. Accept it because the model is confident
   B. Publish it to test engagement
   C. Reject unsupported words and investigate against the audio
   D. Treat the text as a source quotation

4. Which evidence establishes a successful practical result?

   A. A completed quiz only
   B. The command being copied
   C. Actual files, correspondence to audio, manual corrections and a test record
   D. A course headline promising captions

5. What must be checked before bundling the selected FFmpeg build into a paid app?

   A. Only that it is free to download
   B. The exact build license, distribution/source obligations and codec considerations
   C. Whether its filename contains essentials
   D. Nothing if Whisper is MIT

## Answer explanations

1. **B**. Isolation limits dependency conflicts; it does not establish model accuracy or supply-chain safety.

2. **B**. Preserving existing outputs helps avoid destroying earlier evidence or media.

3. **C**. The recording is the reference for transcription; fluency is not proof that words were spoken.

4. **C**. Practical completion requires observed outputs and editorial verification in the actual environment.

5. **B**. Each component has its own applicable terms; one permissive license does not clear the whole bundle.

## Completion checklist

- [ ] New lab location recorded.
- [ ] Python runtime and isolated package environment confirmed.
- [ ] FFmpeg source, matching ZIP checksum and actual build license recorded.
- [ ] Package installation and pip check completed.
- [ ] Owned sample copied and original retained.
- [ ] Audio extraction contains intended speech.
- [ ] Actual Whisper run produced outputs.
- [ ] Names, silence and subtitle timing reviewed.
- [ ] Raw and corrected files kept separately.
- [ ] Test record includes observed versions, time and outcome.
- [ ] No API credentials, production connection or publication used.
- [ ] Five quiz answers reviewed and hands-on evidence recorded.

## Sources

- [Python Windows documentation](https://docs.python.org/3/using/windows.html)
- [Python virtual environments](https://docs.python.org/3/library/venv.html)
- [PyTorch installation selector](https://pytorch.org/get-started/locally/)
- [Whisper official repository](https://github.com/openai/whisper)
- [Whisper command implementation](https://github.com/openai/whisper/blob/main/whisper/transcribe.py)
- [FFmpeg downloads](https://ffmpeg.org/download.html)
- [FFmpeg Windows build provider](https://www.gyan.dev/ffmpeg/builds/)
- [FFmpeg command documentation](https://ffmpeg.org/ffmpeg.html)
- [Whisper license](https://github.com/openai/whisper/blob/main/LICENSE)
- [FFmpeg legal documentation](https://www.ffmpeg.org/legal.html)

## Stop and resume

Save your current step, notes and actual result in My Learning. Reopen the same lesson and resume at the last checkpoint. A saved checkbox is a learner declaration, not independent proof that software ran.

## What’s next

Run and document the hands-on result before requesting a more advanced lesson. Learner owns the exercise; the assigned engineer handles unresolved technical failures. Do not publish, deploy or connect production accounts from this lesson.
