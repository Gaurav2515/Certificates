# 🚀 Quick Deployment Guide for Netlify

## Prerequisites
- A Netlify account (free) - Sign up at https://app.netlify.com/

## Method 1: Drag & Drop (Easiest - 2 minutes)

1. **Prepare the folder**
   - Make sure you're in the `website` folder containing:
     - index.html
     - styles.css
     - script.js
     - assets/ folder
     - netlify.toml

2. **Deploy to Netlify**
   - Go to https://app.netlify.com/
   - Login or create a free account
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the entire `website` folder
   - Wait 10-30 seconds
   - Your site is LIVE! 🎉

3. **Custom Domain (Optional)**
   - Click "Domain settings"
   - Click "Add custom domain"
   - Follow the instructions

## Method 2: GitHub + Netlify (Auto-deploy on updates)

1. **Create GitHub Repository**
   ```bash
   cd website
   git init
   git add .
   git commit -m "Initial commit: Certificate portfolio"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com/
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub"
   - Select your repository
   - Click "Deploy site"
   - Done! Updates will auto-deploy on git push

## Method 3: Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   cd website
   netlify deploy --prod
   ```

4. **Follow the prompts**
   - Choose "Create & configure a new site"
   - Select your team
   - Choose a site name
   - Publish directory: `.` (current directory)

## 🎯 After Deployment

### Your site will be live at:
- https://YOUR-SITE-NAME.netlify.app

### Update Certificate Information
1. Edit `index.html`
2. Update personal information in the contact section:
   ```html
   <a href="mailto:your.email@example.com" class="contact-btn">Send Email</a>
   <a href="https://linkedin.com/in/yourprofile" class="contact-btn">LinkedIn</a>
   ```

### Add More Certificates
1. Add new certificate images to `assets/certificates/`
2. Copy a certificate card block in `index.html`
3. Update the image source and title
4. Redeploy (drag & drop again or git push)

### Custom Domain
1. Buy a domain from any provider (Namecheap, GoDaddy, etc.)
2. In Netlify: Domain settings → Add custom domain
3. Update DNS records as instructed
4. Enable HTTPS (automatic with Netlify)

## ✨ Features to Customize

### Colors
Edit `styles.css` line 8-16:
```css
:root {
    --bg-primary: #FAF9F6;
    --accent-orange: #CD7F5E;
    /* Change these values */
}
```

### Hero Text
Edit `index.html` line 32-34:
```html
<h1 class="hero-title">Your Title Here</h1>
<p class="hero-description">Your description here</p>
```

### Chatbot Responses
Edit `script.js` function `generateResponse()` to customize chatbot answers

## 🔍 Testing Locally

### Option 1: Python
```bash
cd website
python -m http.server 8000
```
Open: http://localhost:8000

### Option 2: Node.js
```bash
npx http-server website
```
Open: http://localhost:8080

### Option 3: VS Code Live Server
- Install "Live Server" extension
- Right-click `index.html`
- Click "Open with Live Server"

## 📱 Mobile Testing

After deployment, test on:
- https://www.browserstack.com/ (free trial)
- Real devices
- Chrome DevTools device emulation

## 🎨 Design Specifications

✅ Off-white background (#FAF9F6)
✅ Burnt orange accents (#CD7F5E)
✅ Space Grotesk headings
✅ Inter body text
✅ Card-based layouts
✅ Smooth scroll animations
✅ Sticky navigation
✅ Mobile hamburger menu
✅ Masonry achievements
✅ Golden background cards
✅ Gradient headers (black to gray)
✅ Orange hover effects
✅ AI chatbot with Esc-to-close

## ⚠️ Troubleshooting

**Issue**: Images not loading
- Solution: Check file paths in index.html match assets/certificates/ folder

**Issue**: Styles not applying
- Solution: Clear browser cache (Ctrl+F5)

**Issue**: Chatbot not working
- Solution: Check browser console for JavaScript errors

**Issue**: Netlify build fails
- Solution: Ensure netlify.toml is in the root of website folder

## 📞 Support

For issues:
1. Check browser console (F12)
2. Verify all files are uploaded
3. Check Netlify deploy logs
4. Ensure images are in correct format (PNG/JPG)

---

🎉 **Congratulations!** Your certificate portfolio is now live on the web!

Share your link: https://YOUR-SITE-NAME.netlify.app
