# Bot Assets Folder

This folder contains all media files for LUCID MD bot.

## Directory Structure

### `/audio`
Store audio files here (MP3, WAV, OGG)
- Bot notification sounds
- Command response sounds
- Music files
- Greeting audio

**Naming Convention**: `command-name.mp3` or `notification-name.mp3`

### `/images`
Store image files here (PNG, JPG, JPEG)
- Bot profile pictures
- Command response images
- Stickers
- Logos and banners

**Naming Convention**: `command-name.png` or `bot-profile.jpg`

### `/videos`
Store video files here (MP4, MKV, WebM)
- Bot demo videos
- Instruction videos
- Command response videos

**Naming Convention**: `command-name.mp4` or `demo-name.mp4`

## How to Use in Commands

### Load an Audio File
```javascript
import { readFileSync } from 'fs';
import path from 'path';

const audioPath = path.join(process.cwd(), 'assets/audio/notification.mp3');
const audioBuffer = readFileSync(audioPath);

await sock.sendMessage(message.key.remoteJid, {
  audio: audioBuffer,
  mimetype: 'audio/mpeg'
});
```

### Load an Image File
```javascript
import { readFileSync } from 'fs';
import path from 'path';

const imagePath = path.join(process.cwd(), 'assets/images/bot-profile.jpg');
const imageBuffer = readFileSync(imagePath);

await sock.sendMessage(message.key.remoteJid, {
  image: imageBuffer,
  caption: 'Bot Profile Picture'
});
```

### Load a Video File
```javascript
import { readFileSync } from 'fs';
import path from 'path';

const videoPath = path.join(process.cwd(), 'assets/videos/demo.mp4');
const videoBuffer = readFileSync(videoPath);

await sock.sendMessage(message.key.remoteJid, {
  video: videoBuffer,
  caption: 'Demo Video',
  mimetype: 'video/mp4'
});
```

## File Size Limits

- **Audio**: Max 16MB per file
- **Images**: Max 16MB per file  
- **Videos**: Max 100MB per file

## Supported Formats

- **Audio**: MP3, WAV, OGG, M4A, FLAC
- **Images**: PNG, JPG, JPEG, WebP, GIF
- **Videos**: MP4, MKV, WebM, AVI, MOV
