# 💖 Valentine's Day Romantic Website

A beautiful, interactive Valentine's Day surprise website with password protection and magical animations.

## ✨ Features

### 🔐 Security
- **Password Protection**: Secure entry with animated login screen (default password: `admin`)
- **Cool Login Interface**: Dark mystical theme with stars, particles, and glowing effects

### 💕 Romantic Content
- **Personalized Hero Section**: Beautiful typing animation with custom name
- **Interactive Gallery**: Flip cards revealing personal photos and romantic messages
- **Custom Images**: Support for personal photos (img1.JPG, img2.jpg, img3.JPG, img4.png)
- **Heartfelt Messages**: Personal romantic messages in multiple languages
- **Confetti Celebration**: Animated confetti when all cards are revealed

### 🎨 Visual Effects
- **Floating Hearts**: Continuous romantic animations
- **Smooth Transitions**: Beautiful hover and click animations
- **Responsive Design**: Works perfectly on all devices
- **Custom Fonts**: Elegant typography with Google Fonts
- **Valentine's Theme**: Red, pink, and romantic color scheme

## 🚀 Technology Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS + Custom CSS-in-JS
- **Fonts**: Playfair Display, Sacramento, Montserrat
- **Animations**: CSS keyframes and transitions
- **Images**: Next.js Image optimization

## 🛠️ Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/srizvi027/Privaterep.git
   cd Privaterep
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:3000` or `http://localhost:3001`

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx            # Main page with password protection
├── components/
│   ├── FinalSection.tsx     # Final message section
│   ├── FlipCard.tsx        # Interactive flip cards
│   ├── FloatingHearts.tsx   # Animated floating hearts
│   ├── GallerySection.tsx   # Photo gallery section
│   ├── GlobalStyles.tsx     # Global style definitions
│   └── HeroSection.tsx     # Hero section with typing animation
├── config/
│   └── content.ts          # Editable content configuration
├── public/
│   ├── img1.JPG            # Personal photos
│   ├── img2.jpg
│   ├── img3.JPG
│   └── img4.png
└── utils/
    └── confetti.ts         # Confetti animation utility
```

## 🎯 Customization

### Update Content
Edit `config/content.ts` to customize:
- Partner's name
- Image paths
- Romantic messages
- Gallery title
- Final message

### Change Password
In `app/page.tsx`, modify the `correctPassword` variable:
```typescript
const correctPassword = 'your-new-password';
```

### Add New Images
1. Place images in the `public/` folder
2. Update the `images` array in `config/content.ts`

## 🌟 Special Features

- **Dark Theme Password Screen**: Mystical login with stars and particles
- **Multi-language Support**: English and Urdu romantic messages
- **Progressive Reveal**: Content unlocks as user interacts
- **Memory-based Experience**: Personal photos and messages
- **Performance Optimized**: Fast loading with Next.js optimization

## 💝 Perfect For

- Valentine's Day surprises
- Anniversary celebrations
- Romantic proposals
- Love letters
- Special romantic occasions

## 🚀 Deployment

The project is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

---

Made with ❤️ for special romantic moments | Happy Valentine's Day! 💖
