# Choose and set up your camera

You do not need to buy a camera to start streaming or making videos. The smartphone you already own almost always produces a cleaner image than a budget webcam, and both Windows 11 and macOS now support phones as built-in webcams. In this lesson, you will pick the right camera path, connect it cleanly, and lock the settings that keep your picture steady.

## Start with the camera you already own

Good video follows a simple upgrade order. Start free, and only buy hardware when your current setup actually holds you back.

![Three-step camera upgrade path from phone to USB webcam to mirrorless camera](media/camera-upgrade-path.svg)

1. **Phone as webcam (free):** Best first step. Your phone's rear camera is sharper than most built-in laptop webcams.
2. **Dedicated USB webcam:** Useful when you need your phone free for chat, alerts, or calls during a stream.
3. **Mirrorless camera with a capture card:** Only consider this after you outgrow a phone or webcam.

For now, pick whichever option you already have on your desk and set it up cleanly.

## Use an Android phone on Windows 11

Windows 11 can use an Android phone as a wireless webcam through **Phone Link** without third-party software.

Check your requirements first:

- A **Windows 11** PC.
- A phone running **Android 10 or later**.
- The **Link to Windows** app version **1.24022.0 or later** on the phone.

Follow these steps to connect:

1. Install or update **Link to Windows** on your Android phone.
2. On your PC, open `Settings > Bluetooth & devices > Mobile devices`.
3. Turn on mobile device access, select your phone, and enable using it as a connected camera.
4. On your phone, allow camera permission when **Link to Windows** asks.
5. Open **OBS Studio**, add a **Video Capture Device** source, and pick your phone from the device list.

Keep the phone plugged into a charger and mounted sideways (landscape) so it matches a 16:9 video frame.

## Use an iPhone on Mac with Continuity Camera

Mac users can connect an iPhone with Apple's built-in **Continuity Camera**.

Check your requirements first:

- An **iPhone XR or newer** running **iOS 16 or later**.
- A Mac running **macOS Ventura 13 or later**.
- Both devices signed in to the same Apple Account with two-factor authentication turned on.
- **Bluetooth** and **Wi-Fi** turned on, with both devices close together.

Follow these steps to connect:

1. Mount your iPhone near the Mac so it is steady, with the **rear cameras** facing you.
2. Lock the iPhone screen and place it in **landscape** orientation so apps pick it up automatically.
3. Plug the iPhone into power so the battery does not drain mid-session.
4. Open OBS Studio or FaceTime and choose your iPhone from the camera menu.

Apple also includes built-in video effects for Continuity Camera: **Center Stage**, **Portrait mode**, **Studio Light**, and **Desk View**.

## Third-party apps and mirrorless cameras

If your computer and phone do not match the built-in tools above (for example, an iPhone with a Windows PC), third-party webcam apps can bridge the gap. Check each app's current pricing page before installing, because free-tier limits can change.

- **Camo (free tier):** Supports up to **720p** for free, with higher resolutions up to 4K in Pro. Free Camo is reported to run without watermarks or ads.
- **DroidCam (free tier):** Supports **640x480** standard definition for free. Resolutions like 720p and 1080p require Pro, and trial high-resolution modes show a watermark. Third-party listings conflict on DroidCam's maximum Pro resolution (1080p vs 4K) and ad-based watermark removal, so check the official app page before paying.

If you later upgrade to a **mirrorless or DSLR camera**, keep these general guidelines in mind (exact details vary by model, so verify in your camera's manual and capture card guide):

- Confirm the camera can output **clean HDMI** with no battery icons, focus boxes, or menu text on screen.
- Connect the HDMI cable to a **capture card** or UVC adapter on your computer.
- Use a **dummy battery** or continuous USB-C power adapter so the camera does not shut off during long recordings.

## Lock frame rate, shutter, white balance, and exposure

Auto camera modes constantly shift brightness, color, and focus whenever you lean forward or your monitor changes color. Locking four settings stops that distraction.

![Shutter speed and power frequency guide showing safe settings for 60 Hz and 50 Hz regions](media/shutter-flicker-guide.svg)

1. **Frame rate (fps):** Choose **30 fps** or **60 fps** in 60 Hz countries like the US.
2. **Shutter speed:** The **180-degree rule** sets shutter speed to about twice your frame rate, such as `1/60` at 30 fps or `1/48` at 24 fps. Under US **60 Hz** mains power, indoor lights pulse **120 times per second**. A `1/48` shutter can cause visible flicker. Use **`1/60` at 30 fps or 60 fps** in the US, which is safe across every technical guide. In **50 Hz** regions such as Europe, use **25 fps or 50 fps** with a **`1/50` or `1/100`** shutter. Note that ordinary phone camera apps usually do not let you set shutter speed manually.
3. **White balance:** Turn off auto white balance and set a fixed **Kelvin** value that matches your room lights (for example, `5600K` for daylight LEDs).
4. **Exposure and focus:** Turn off auto exposure and auto focus once you are seated. On a phone, tap and hold on your face to lock **AE/AF**. As general photography practice, add more room light before raising **ISO**, because high ISO adds grainy noise to dark areas.

## Try it: test your camera and stop exposure pumping

Do this free two-part test at your desk right now.

1. Record a 10-second clip with your laptop webcam and a 10-second clip with your phone-as-webcam in the exact same lighting. Play both back side by side and compare shadow noise and sharpness.
2. Point your camera at yourself with auto exposure on and wave your hand in front of the lens. Watch the brightness jump up and down (called pumping).
3. Turn on your exposure, focus, and white balance locks, then wave your hand again. Your face brightness and color should stay steady.

## Common mistakes

- **Using the selfie camera:** Rear phone cameras have larger sensors and sharper lenses than front cameras.
- **Filming in portrait for widescreen:** Turn your phone sideways for 16:9 streams and videos.
- **Shooting 24 fps at 1/48 under US house lights:** This mismatch with 60 Hz power causes rolling flicker bands.
- **Forgetting power:** Video streaming drains phone batteries fast. Plug in before you hit Go Live.
- **Leaving auto white balance on:** Changing your shirt or opening a bright game window will make your skin tone shift mid-video.
