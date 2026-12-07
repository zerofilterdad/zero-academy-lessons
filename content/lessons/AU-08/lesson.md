# Fix hum, buzz, clipping, and audio-video sync drift

Sooner or later, every creator runs into a stubborn low hum, raspy electrical buzz, harsh crackling, or lips moving out of sync with speech. Instead of guessing or buying new gear, you can isolate each problem in minutes. This lesson gives you a safe, step-by-step diagnostic playbook for hum, buzz, clipping, and audio-video sync.

## Ground loop hum vs. EMI/RFI buzz (and electrical safety)

Not all electrical noise comes from the same cause. Listen closely to tell them apart (vendor guidance from Shure Support):

**Ground Loop Hum** sounds like a smooth, steady low drone at **60 Hz** (Americas) or **50 Hz** (Europe). It happens when multiple AC-powered devices connected by audio cables are plugged into different electrical outlets or grounds, creating a current loop.

Safe fixes for ground loop hum:

1. Plug your PC, audio interface, mixer, and studio monitors into the **same power strip or outlet** where safe.
2. Use **balanced XLR or TRS cables** instead of unbalanced 3.5mm or RCA cables.
3. Add an **inline audio ground-loop isolator** (isolation transformer), which lifts only the **audio shield** ground, never the AC safety ground.

**CRITICAL SAFETY WARNING:** **NEVER** use a 3-prong-to-2-prong AC "cheater plug" to defeat electrical safety grounding. Removing AC safety ground creates a serious shock hazard.

**EMI / RFI Buzz** sounds harsher, raspy, or like a high-pitched whine. It comes from electromagnetic interference near power transformers, dimmer switches, LED power supplies, GPU coil whine, or damaged unshielded cables.

1. **Quick diagnostic test (Shure):** Rotate a dynamic microphone **90 degrees**. If the buzz changes volume or disappears, the mic's voice coil is picking up a nearby magnetic field rather than a cable ground loop.
2. **Fixes:** Move your mic and audio cables away from power bricks and power strips. If a power cable and audio cable must cross, cross them at a **90-degree angle** instead of running them side by side. Replace damaged or unshielded cables.

![Two-panel diagnostic guide comparing ground loop hum and EMI buzz on the left with constant sync offset and progressive clock drift on the right](media/hum-buzz-and-sync-troubleshooting.svg)

## Hunt down clipping at all three stages

**Clipping** sounds like harsh crackling, looks like flattened square-topped waveforms, and pushes meters red at **0 dBFS**. Severe digital clipping permanently destroys waveform peaks, so prevention always beats repair. Check all three stages in order:

1. **Mic capsule overload:** Screaming right into a sensitive condenser overloads the capsule itself. Fix it with distance, an off-axis angle, or the mic's built-in **-10 dB or -20 dB pad** switch.
2. **Interface preamp overload:** Your hardware gain knob is too high. Turn it down until loud peaks stay below **-6 dBFS**.
3. **Software or master bus clipping:** Filters or multiple tracks adding together push the final output past **0 dBFS**. Lower individual track faders and keep a **Limiter** at **-1.0 to -2.0 dB** last in your chain.

## Fix constant audio-video sync offset

If your audio is consistently ahead of or behind your camera from the very first second, you have a **constant sync offset**. Cameras and capture cards often add **30 to 150 ms** of video processing delay while microphones arrive almost instantly.

1. Record a 10-second video of yourself clapping your hands clearly in front of the camera.
2. Play the recording back to see whether the clap sound arrives before or after your hands meet.
3. In **OBS Studio**, open `Edit -> Advanced Audio Properties`.
4. Adjust **Sync Offset (ms)** on your microphone source. A **positive** number delays audio to match slower video; a **negative** number advances audio.
5. **Important note:** OBS Sync Offset affects your **recordings and streams**, not local Audio Monitoring in your headphones. Always verify with a short recorded clap test.

## Stop progressive audio-video sync drift

If your recording starts in sync and slowly slides out of sync after **30 to 60+ minutes**, you have **progressive sync drift**. Check these three common causes:

1. **Sample rate mismatch (community guideline):** Windows audio is set to **44.1 kHz** while OBS Studio is set to **48 kHz** (or the reverse). Lock **Windows Sound Settings**, your **audio interface driver**, and **OBS Studio** (`Settings -> Audio`) to the exact same rate: **48 kHz** for video workflows.
2. **Driver timestamps (vendor guidance):** Open your Audio Source Properties in OBS Studio and toggle **Use Device Timestamps** off (or on, depending on your USB audio driver). This fixes long-session drift on many Windows USB interfaces and webcams.
3. **Variable Frame Rate (VFR) or CPU overload:** Dropped video frames cause audio and video clocks to drift apart in editors like DaVinci Resolve. Record at **Constant Frame Rate (CFR)** and check `View -> Stats` in OBS Studio for rendering or encoding lag.

## Common mistakes

- **Using a Noise Gate to hide electrical hum:** A gate hides the hum only while you are silent, so the hum blasts back in behind every word. Fix the ground loop or cable routing instead.
- **Trying to judge OBS Sync Offset through live headphone monitoring:** Monitoring ignores Sync Offset. Record a 5-second clap clip and play it back.
- **Fixing clipping with a software plugin after recording:** Software cannot rebuild peak audio data that clipped flat at 0 dBFS inside your preamp. Lower hardware gain before recording.

## Try it

Run a 5-minute audio health and sync check on your setup right now.

1. Check your cables: confirm your PC and audio gear share a safe power strip where practical, and separate audio cables from power bricks (crossing at 90 degrees if needed).
2. Open **Windows Sound Settings** and **OBS Studio** (`Settings -> Audio`) and verify both are locked to **48 kHz**.
3. Record a 10-second clip where you speak loudly (checking that peaks stay below **-6 dBFS** with zero red clipping) and clap once on camera.
4. Play back the recording. If the clap sound arrives before your hands meet, add a positive **Sync Offset (ms)** in `Edit -> Advanced Audio Properties` and re-test until it locks in.
5. Open `View -> Stats` in OBS Studio during a quick test recording and verify zero missed or skipped frames.

Complete the checklist under **Try it** below, then mark this lesson done.
