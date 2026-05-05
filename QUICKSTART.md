# 🚀 Quick Start - Digital Works Infrastructure

Get running in 5 minutes.

## ⚡ Installation

### Step 1: Extract
```bash
unzip digital-works-infrastructure.zip
cd digital-works-infrastructure
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Run Locally
```bash
npm run dev
```

### Step 4: Open in Browser
Visit: **http://localhost:3000**

✅ **Done!** Your site is running.

---

## 🔧 First Configuration

### Change WhatsApp Number (IMPORTANT)

**Before testing forms:**

1. Open `app/utils/whatsapp.js`
2. Find these lines:
   ```javascript
   export const submitToWhatsApp = (formData, recipientNumber = '234810999754') => {
   export const getWhatsAppLink = (text = '', recipientNumber = '234810999754') => {
   ```
3. Replace `234810999754` with your WhatsApp number
4. Format: `234XXXXXXXXXX` (no + or 0 prefix, 12 digits)

**Example:**
```javascript
export const submitToWhatsApp = (formData, recipientNumber = '234901234567') => {
```

### Update Contact Info (Optional)

1. Open `app/components/Footer.jsx`
2. Update phone/email links
3. Open `app/contact/page.jsx`
4. Update contact details

---

## 📱 Test Everything

Visit each page and test:

- [ ] **Home** - http://localhost:3000
- [ ] **Request Worker** - http://localhost:3000/request-worker
  - Fill form → Click "Send Request via WhatsApp"
  - Should open WhatsApp with your message
- [ ] **Become Worker** - http://localhost:3000/become-worker
  - Check boxes for skills → Click submit
  - Should open WhatsApp
- [ ] **Services** - http://localhost:3000/services
- [ ] **Success Stories** - http://localhost:3000/success-stories
- [ ] **Contact** - http://localhost:3000/contact
  - Test contact form
  - Click WhatsApp, Phone, Email links

**Test on mobile** using Chrome DevTools (F12 → Toggle Device)

---

## 🌐 Deploy (2 Minutes)

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts. Site goes live immediately.

### Alternative: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## 🎨 Customization Basics

### Change Brand Name
- Open `app/components/Navigation.jsx` → Line 14
- Change `<span>Digital Works</span>`

### Change Colors
- Edit `tailwind.config.js`
- Update hex values in `colors` object
- Also update CSS variables in `app/globals.css`

### Add/Remove Services
Update in 4 places:
1. `app/page.jsx` (homepage services grid)
2. `app/services/page.jsx` (services page)
3. `app/request-worker/page.jsx` (form dropdown)
4. `app/become-worker/page.jsx` (worker skills checkboxes)

### Replace Success Stories
- Edit `app/success-stories/page.jsx`
- Replace dummy data with real stories

---

## 🆘 Troubleshooting

### "Port 3000 is already in use"
```bash
npm run dev -- -p 3001  # Use different port
```

### "WhatsApp link doesn't work"
- Check phone number format in `app/utils/whatsapp.js`
- Should be `234XXXXXXXXXX` (12 digits, no + or 0)
- Test link directly: `https://wa.me/234XXXXXXXXXX`

### "Images not loading"
- Check browser console (F12)
- Verify Unsplash URLs are correct
- Check internet connection

### "Forms not submitting"
- Fill all required fields (marked with *)
- Check browser console for errors
- Verify WhatsApp number is correct

---

## ✅ Before Going Live

- [ ] Change WhatsApp number
- [ ] Test forms on mobile device
- [ ] Update contact email/phone
- [ ] Review all text for accuracy
- [ ] Replace dummy success stories with real ones
- [ ] Deploy to Vercel or Netlify
- [ ] Test live site from different devices

---

## 📚 Full Guides

- **README.md** - Complete technical documentation
- **CUSTOMIZATION.md** - Detailed how-to guide (if included)

---

## 🎯 You're Ready!

Your site is production-ready. All pages work. All forms integrated with WhatsApp. Mobile-first design. Professional styling.

**Deploy and launch.** 🚀

---

**Questions?** Check README.md or the code comments.

**Wallahi, you've got this.** 💪
