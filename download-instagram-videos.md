# Download & Add Instagram Videos to Booking CTA Section

## Step 1: Download Videos from Instagram

Visit these URLs and download the videos:
- https://www.instagram.com/p/DOz9ps6DOlK/
- https://www.instagram.com/p/DOdBocHDHl2/

### Recommended Tools:
1. **SnapInsta**: https://snapinsta.app/
2. **iGram**: https://igram.world/
3. **SaveFrom**: https://en.savefrom.net/

## Step 2: Compress Videos (Optional but Recommended)

If videos are large (>5MB), compress them:

### Using Online Tool:
- Go to: https://www.freeconvert.com/video-compressor
- Upload video
- Set quality to 70-80%
- Target resolution: 1280x720 or 1920x1080
- Download compressed file

### Using ffmpeg (if installed):
```bash
# Compress first video
ffmpeg -i downloaded-video-1.mp4 -vf "scale=1280:720" -c:v libx264 -crf 28 -preset fast -c:a aac -b:a 128k -movflags +faststart public/video/booking-cta-1.mp4

# Compress second video
ffmpeg -i downloaded-video-2.mp4 -vf "scale=1280:720" -c:v libx264 -crf 28 -preset fast -c:a aac -b:a 128k -movflags +faststart public/video/booking-cta-2.mp4
```

## Step 3: Add Videos to Project

Place the videos in the `public/video/` folder with these exact names:
- `public/video/booking-cta-1.mp4` (for Book Appointment card)
- `public/video/booking-cta-2.mp4` (for Consult Experts card)

## Step 4: Verify

After adding videos, refresh the website and check:
- Videos should autoplay in the background of both booking cards
- Videos should be subtle (low opacity) so text remains readable
- On hover, video opacity should increase slightly

---

## Current Setup:
✅ Code already updated in `BookingCTASection.tsx`
✅ Video backgrounds configured with proper opacity
✅ Hover effects added
⏳ Waiting for video files to be added
