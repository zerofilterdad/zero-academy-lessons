# Run a test before you go live

Most stream disasters, such as no sound, a black game screen or the wrong scene, are found in a two-minute test. Professionals test off-air every time they change something.

## Test with a local recording first

A recording uses the same scenes and audio as a stream, but nobody sees it.

1. Press **Start Recording**. Switch through every scene, talk, and play for a minute.
2. Stop and watch the file.
3. If you record in **MKV**, a crash will not ruin the file. **File → Remux Recordings** turns MKV into MP4 for editing.

## Then a private stream

To test the internet side, do a real stream that nobody can find:

- On YouTube, create the stream with visibility set to **Private** or **Unlisted**.
- On Twitch, stream with a test title and check it yourself, or use a test setup recommended in Twitch's own guides.

Open **View → Docks → Stats** in OBS. Watch the **dropped frames** numbers. A few are normal, but if they keep climbing, lower your bitrate or use a wired connection.

## Use settings the platform recommends

Twitch and YouTube publish recommended encoder settings (resolution, frame rate, bitrate, keyframe interval). Use their official pages, linked below, instead of random videos: the numbers change over time and differ between platforms.

A common rule on both is a **keyframe interval of 2 seconds**.

## Try it

Do the checklist under **Try it** below. Then tick this step.
