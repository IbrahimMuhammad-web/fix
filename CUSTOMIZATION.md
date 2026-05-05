# 🎨 Customization Guide - Digital Works Infrastructure

Complete guide to customizing everything.

---

## 🔄 WhatsApp Number (CRITICAL)

### Change the Number

**File**: `app/utils/whatsapp.js`

Find:
```javascript
export const submitToWhatsApp = (formData, recipientNumber = '234810999754') => {
export const getWhatsAppLink = (text = '', recipientNumber = '234810999754') => {
```

Replace `234810999754` with your number.

**Format**: `234XXXXXXXXXX` (12 digits, no + or 0 prefix)

**Examples**:
- For `+234 810 999 754` → use `234810999754`
- For `0810 999 754` → use `234810999754`

---

## 🎨 Colors

All colors in `tailwind.config.js`:

```javascript
colors: {
  'dw-cream': '#F8F6F2',      // Background
  'dw-sand': '#E8DFD5',        // Accents
  'dw-warm': '#D4C5B3',        // Secondary
  'dw-forest': '#2D5A3D',      // Primary (buttons)
  'dw-olive': '#5A6B52',       // Text accents
  'dw-charcoal': '#3A3A3A',    // Main text
  'dw-gold': '#C4A574',        // Highlights
  'dw-light': '#FAFBF9',       // Light bg
}
```

### Change a Color

Example: Change forest green from `#2D5A3D` to `#1a4d2e`

1. Open `tailwind.config.js`
2. Find `'dw-forest': '#2D5A3D'`
3. Replace with `'dw-forest': '#1a4d2e'`
4. Also update `app/globals.css`:
   ```css
   --dw-forest: #1a4d2e;
   ```

Save and reload. Changes apply immediately.

---

## ✏️ Brand Name & Text

### Change "Digital Works" to Your Name

**Files to update:**

1. **Navigation** - `app/components/Navigation.jsx`
   - Line 14: `<span>Digital Works</span>`
   - Line 47: `<span>Digital Works</span>`

2. **Footer** - `app/components/Footer.jsx`
   - Line 6: `<span>Digital Works</span>`

3. **Page Title** - `app/layout.jsx`
   - Line 5-7: Update `title` and `description`

4. **Homepage Hero** - `app/page.jsx`
   - Line 14: Update headline
   - Line 15: Update subheading

---

## 🖼️ Images

### From Unsplash

All images currently use Unsplash URLs. To change:

1. Go to https://unsplash.com
2. Search for image (e.g., "Nigerian women helping")
3. Copy image URL
4. Find the old URL in code
5. Replace with new URL

**Keep URL format**: `https://images.unsplash.com/photo-XXX?w=600&h=400&fit=crop`

### Local Images

To use your own images:

1. Add images to `public/images/`
2. Update URLs in code:
   ```jsx
   <img src="/images/my-image.jpg" alt="Description" />
   ```

---

## ✅ Services

Services appear in multiple places. Update all 4:

### 1. Homepage Overview
**File**: `app/page.jsx` (Line ~120)

```jsx
{['Cleaning', 'Laundry', 'Cooking', 'Home Help', 'Errands', 'Gardening', 'Delivery', 'Repairs'].map((service) => (
  // Replace array with your services
))}
```

### 2. Services Page
**File**: `app/services/page.jsx` (Line ~5)

```javascript
const services = [
  {
    name: 'Cleaning',
    description: '...',
    icon: '🧹',
    tasks: ['Room cleaning', '...'],
    image: 'https://...'
  },
  // Add/modify services here
];
```

### 3. Request Worker Form
**File**: `app/request-worker/page.jsx` (Line ~180)

```jsx
<option value="Cleaning">Cleaning</option>
<option value="Laundry">Laundry</option>
// Update these options
```

### 4. Become Worker Form
**File**: `app/become-worker/page.jsx` (Line ~100)

```javascript
const services = ['Cleaning', 'Laundry', 'Cooking', ...];
// Update this array
```

---

## 📰 Success Stories

**File**: `app/success-stories/page.jsx` (Line ~5)

```javascript
const stories = [
  {
    name: 'Amina Hassan',
    location: 'Abuja, Nigeria',
    role: 'Cleaner & Home Helper',
    story: '...',
    date: 'March 2024',
    image: 'https://...',
    earnings: '15,000/week',
    jobs: '12 completed'
  },
  // Add real stories here
];
```

### Replace with Real Data

Use actual:
- Names (with permission)
- Locations in Abuja/Nigeria
- Real testimonials
- Real earnings
- Real job counts

---

## 💬 Contact Information

### Update Email

**Files**:
1. `app/components/Footer.jsx` - Line 45
2. `app/contact/page.jsx` - Line 55

```jsx
<a href="mailto:support@digitalworks.ng">
  support@digitalworks.ng
</a>
```

Replace `support@digitalworks.ng` with your email.

### Update Phone

**Files**:
1. `app/components/Footer.jsx` - Line 47
2. `app/contact/page.jsx` - Line 64

```jsx
<a href="tel:+234810999754">
  08109999754
</a>
```

Replace with your phone number.

---

## 📝 Text & Messaging

### Homepage Hero Section
**File**: `app/page.jsx` (Line ~14-20)

```jsx
<h1>Dignified Work. Real Income.</h1>
<p>Digital Works Infrastructure connects...</p>
```

Edit the headline and description.

### Trust Section
**File**: `app/page.jsx` (Line ~60-75)

Three cards with titles and descriptions. Edit each card's text.

### FAQ Section
**File**: `app/contact/page.jsx` (Line ~200+)

```jsx
<details>
  <summary>How long does it take to find a worker?</summary>
  <p>Your answer here...</p>
</details>
```

Add/modify FAQ questions and answers.

---

## 🧩 Navigation Links

### Add a New Page

1. Create folder: `app/my-page/`
2. Create file: `app/my-page/page.jsx`
3. Update Navigation in `app/components/Navigation.jsx`
4. Add link to both desktop and mobile navs

---

## 🚀 After Changes

### Test Locally
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy
```bash
vercel  # or netlify deploy
```

---

## 🎯 Common Changes Checklist

- [ ] WhatsApp number updated
- [ ] Brand name changed (if needed)
- [ ] Colors customized (if desired)
- [ ] Contact email/phone updated
- [ ] Services list updated
- [ ] Success stories replaced with real data
- [ ] Tested locally on mobile
- [ ] Deployed to Vercel/Netlify

---

## 💡 Pro Tips

1. **Search & Replace** - Use Ctrl+H (VS Code) to find/replace across files
2. **Test Colors** - Use a color picker to get exact hex values
3. **Image Optimization** - Unsplash images are already optimized
4. **Mobile Testing** - Always test changes on real phone
5. **Backup** - Keep original files before major changes

---

## 📚 Need Help?

- Check README.md for technical details
- Check QUICKSTART.md for setup
- Check code comments in files
- Refer to Next.js docs: https://nextjs.org/docs

---

**You can customize everything. Be intentional with design choices.** 🎨
