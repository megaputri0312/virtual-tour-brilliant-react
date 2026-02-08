# Virtual Tour Brilliant - React

Refactored version of Virtual Tour Brilliant using React, **Marzipano**, and modern web technologies.

## 🚀 Features

- **Homepage AR Brilliant**: Interactive landing page with day/night transitions, **background audio**, camera permissions
- **Virtual Tour 360°**: Immersive 360° panorama viewer with **26 rooms** using **Marzipano** and **hotspot navigation**
- **Registration System**: Complete registration form with validation, Text-to-Speech tutorial, and CSV export

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM
- **360° Viewer**: **Marzipano** (equirectangular panorama viewer)
- **Build Tool**: Vite
- **Backend**: Express.js (for production serving)
- **Styling**: CSS3 with modern features (glassmorphism, animations)

## 📦 Installation

```bash
# Install dependencies
npm install
```

## 🎵 Audio Setup

The application supports background music. To enable it:

1. **Place your audio file** at `public/audio.mp3`
   - Supported formats: MP3 (recommended), WAV, OGG
   - The file will loop continuously when enabled

2. **User controls audio**:
   - Click **YES** on Audio Popup → Music plays throughout the app
   - Click **NO** on Audio Popup → No music plays

3. **Without audio file**:
   - App works normally without `audio.mp3`
   - Console will show a helpful warning
   - All other features remain functional

## 🏃 Development

```bash
# Start Vite development server (port 3000)
npm run dev
```

Open **http://localhost:3000** in your browser.

## 🗺️ Routes

- `/` - Homepage with audio popup, welcome screen, and camera permission
- `/virtual-tour` - **360° virtual tour dengan Marzipano dan hotspot navigation**
- `/registration` - Registration form dengan AR background

## ✨ Key Features

### Homepage
- **Audio Popup** - YES/NO choice untuk background music
- Animated 360° rotating background
- Day/night image transitions (every 7 seconds)
- Welcome message with animated title
- Camera permission request → redirects to Virtual Tour

### Audio System 🎵
- **Background music** plays throughout the app when enabled
- **User-controlled** - YES enables, NO disables
- **Persistent state** - Choice remembered during session
- **Graceful fallback** - Works without audio file
- **Console feedback** - Clear logs for debugging

### Virtual Tour ⭐ Marzipano Implementation
- **26 panoramic 360° rooms** with high-quality equirectangular images
- **Hotspot navigation** - Click hotspots (➜) to move between rooms
- **Toggleable room list** - Click list icon (☰) to show/hide sidebar (default: hidden)
- **Home button** (🏠) - Return to homepage anytime
- **Day/night lighting toggle** (every 2 seconds)
- **Smooth transitions** between rooms (1 second)
- **User-controlled exploration** - No auto-rotation
- Full camera controls (mouse drag/touch)
- Room information overlay

**Navigation Controls:**
- 🏠 **Home button** - Top left, returns to homepage
- ☰ **List button** - Top right, toggle room list visibility
- **Hotspots** - Blue circles with arrows (➜) in panorama
- **Sidebar** - Click any room name to jump directly

**Hotspot Features:**
- Animated pulse effect
- Hover tooltips dengan room labels
- Smooth scene transitions (1 second)
- Strategic placement untuk natural navigation flow

### Registration
- Form validation (email, phone number)
- Text-to-Speech tutorial (Indonesian language)
- Progress tracking and viewer counter
- Success confirmation popup
- CSV export functionality
- AR background atmosphere

## 🎮 How to Use

### Starting from Homepage:
1. **Visit** http://localhost:3000
2. **Audio Popup** → Click "YES" untuk enable music, atau "NO" untuk skip
3. **Welcome Popup** → Click "START"
4. **Camera Popup** → Click "Izinkan Kamera"
5. **Auto-redirect** to Virtual Tour

### Using Virtual Tour:
1. **Look around** - Drag to view 360°
2. **Find hotspots** - Blue circular icons with arrow (➜)
3. **Click hotspot** - Move to connected room
4. **Toggle room list** - Click ☰ button (top right)
5. **Jump to room** - Click room name in sidebar
6. **Return home** - Click 🏠 button (top left)

### Audio Behavior:
- **If YES selected**: Music plays in background (loops continuously)
- **If NO selected**: Silent mode, no audio
- **Console logs**: Check browser console for audio status

### Room Structure
The tour includes 26 interconnected rooms:
- Ruang 1, 2, 3
- Ruang 4A, 4B
- Ruang 5A, 5, 5B, 5C, 5D, 5E, 5F, 5G
- Ruang 6, 6A
- Ruang 7, 7A, 7B
- Ruang 8, 9
- Ruang 11, 11A, 11B
- Ruang 12, 13, 14

Each room has 2-4 hotspots connecting to nearby rooms.

## 🌐 Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (limited AR support)

**Note**: Web Speech API is used for Text-to-Speech in Registration page.

## 🔧 Configuration

### Adding/Modifying Hotspots

Edit `src/data/roomsData.js`:

```javascript
{
  id: 'room-1',
  name: 'Ruang 1',
  image: '/assets/foto360/1.jpg',
  hotspots: [
    { 
      id: 'hs-1-2', 
      yaw: 0.5,      // Horizontal angle (radians)
      pitch: -0.1,   // Vertical angle (radians)
      targetRoom: 'room-2', 
      label: 'Ke Ruang 2' 
    }
  ]
}
```

### Customizing Background Audio

Replace `public/audio.mp3` with your preferred music:
- **Format**: MP3 recommended for best compatibility
- **File size**: Compress for faster loading
- **Loop**: Audio will automatically loop
- **Volume**: Adjust in browser or edit AudioContext.jsx

## 🏗️ Production Build

```bash
# Build production bundle
npm run build

# Preview production build
npm run preview

# Serve production with Express (port 9090)
npm run server
```

## 📝 License

ISC

## 👥 Author

Virtual Tour Brilliant Team

---

## 🆕 Recent Updates

### v2.2 - Background Audio Integration
- ✅ Added **background music** support via `public/audio.mp3`
- ✅ **YES button** → Enables and plays audio (loops)
- ✅ **NO button** → Disables audio completely
- ✅ **Graceful error handling** - Works without audio file
- ✅ **Console feedback** - Clear status logs
- ✅ **Persistent audio state** - Maintained throughout session

### v2.1 - Navigation & UI Improvements
- ✅ Added **Home button** (🏠) to virtual tour
- ✅ Added **Toggle button** (☰) to show/hide room list
- ✅ Room list **hidden by default**
- ✅ Smooth slide-in animation
- ✅ Integrated navigation between pages

### v2.0 - Marzipano Integration
- ✅ Replaced A-Frame with Marzipano viewer
- ✅ Removed automatic photo rotation
- ✅ Added hotspot-based navigation
- ✅ Added interactive room list sidebar
- ✅ Improved user control and exploration
