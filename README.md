# Digital Works Infrastructure

**Dignity-first home services platform for Northern Nigeria**

A modern, mobile-first web application connecting skilled workers with families who need services. Fair pricing. Honest work. Real income.

## 🎯 Overview

Digital Works Infrastructure is a platform that:
- **For Clients**: Request skilled workers for services like cleaning, cooking, repairs, and more
- **For Workers**: Register to earn fair income through honest work
- **For Everyone**: Built on dignity, transparency, and trust

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 with Tailwind CSS
- **Styling**: Custom CSS variables with Tailwind
- **Communication**: WhatsApp API integration for form submissions
- **Deployment-Ready**: Production-grade Next.js application

## 📋 Features

### Pages
1. **Home** - Landing page with hero, trust section, services overview, how it works, and success stories
2. **Request a Worker** - Form for clients to request services (submits to WhatsApp)
3. **Become a Worker** - Registration form for workers (submits to WhatsApp)
4. **Services** - Detailed service descriptions with images
5. **Success Stories** - Real testimonials and statistics from community
6. **Contact** - Multi-channel contact form with FAQ

### Components
- Responsive Navigation (Desktop nav + Mobile bottom tab bar)
- Professional Footer
- WhatsApp form integration
- Trust & Safety messaging
- Service cards with imagery
- Success story cards
- FAQ section

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Extract the zip file
cd digital-works-infrastructure

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Configuration

### WhatsApp Integration

The application uses WhatsApp for form submissions. The default number is set to **+234810999754** (test number).

To change the WhatsApp number:

1. Open `/app/utils/whatsapp.js`
2. Update the default `recipientNumber` in both functions:
   ```javascript
   export const submitToWhatsApp = (formData, recipientNumber = '234XXXXXXXXXX') => {
     // recipientNumber should be without + or 0 prefix
   };
   ```

Format: Use `234XXXXXXXXXX` (without + or 0 prefix, 12 digits total)

## 🎨 Design System

### Color Palette
- **Cream**: `#F8F6F2` (background)
- **Sand**: `#E8DFD5` (accents)
- **Forest Green**: `#2D5A3D` (primary)
- **Olive**: `#5A6B52` (secondary)
- **Charcoal**: `#3A3A3A` (text)
- **Gold**: `#C4A574` (highlights)

### Typography
- **Font Family**: Segoe UI, Roboto, Helvetica Neue (clean, readable, accessible)
- **Responsive**: Scales from mobile to desktop
- **Accessibility**: Focus states, good contrast, readable line heights

## 📱 Mobile-First Design

- Bottom navigation bar optimized for thumb navigation
- Touch-friendly form inputs
- Responsive images from Unsplash
- Mobile-optimized spacing and typography
- Hamburger menu for mobile navigation

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to change the color palette.

### Services
Update services list in:
- `/app/page.jsx` (homepage)
- `/app/services/page.jsx` (services page)
- `/app/request-worker/page.jsx` (request form options)
- `/app/become-worker/page.jsx` (worker skills)

### Success Stories
Dummy data is in `/app/success-stories/page.jsx`. Replace with real stories as they develop.

### Images
Currently pulling from Unsplash. To use local images:
1. Add images to `/public/images/`
2. Update image paths in components

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- **Netlify**: Works with standard Next.js deployment
- **Railway**: Easy one-click deployment
- **Self-hosted**: Use standard Next.js deployment

## 📚 Project Structure

```
digital-works-infrastructure/
├── app/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── utils/
│   │   └── whatsapp.js
│   ├── layout.jsx
│   ├── page.jsx (home)
│   ├── globals.css
│   ├── request-worker/page.jsx
│   ├── become-worker/page.jsx
│   ├── services/page.jsx
│   ├── success-stories/page.jsx
│   └── contact/page.jsx
├── public/
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## 🔐 Security Notes

- WhatsApp links use URL encoding for safe transmission
- Form validation on client-side
- No API keys exposed in frontend code
- CORS-friendly for WhatsApp integration

## 📧 Support

For issues or questions:
- WhatsApp: +234810999754
- Email: support@digitalworks.ng

## 📄 License

MIT License - Feel free to modify and use as needed.

## ✨ Key Features

✅ Fully responsive design  
✅ WhatsApp form integration  
✅ Professional color system  
✅ Trust-focused messaging  
✅ Mobile-first navigation  
✅ Success story testimonials  
✅ Service showcase  
✅ Contact & FAQ  
✅ Production-ready code  
✅ Easy customization  

---

**Built with dignity and care for Northern Nigerian communities.**
