# Certificate Portfolio Website

A modern, retro-monochrome aesthetic website to showcase professional certificates and achievements.

## 🎨 Design Features

- **Color Scheme**: Off-white background (#FAF9F6) with burnt orange accents (#CD7F5E)
- **Typography**: Space Grotesk for headings, Inter for body text
- **Layout**: Clean card-based layouts with subtle shadows and rounded corners
- **Animations**: Smooth scroll animations with fade-in/slide-in effects
- **Navigation**: Sticky navigation with mobile hamburger menu
- **Achievements**: Masonry-style achievement cards with golden background
- **Interactive Elements**: Orange hover effects on all interactive elements

## 🚀 Features

### Certificate Showcase
- Grid layout displaying all certificates
- Click to view certificates in full-size modal
- Download functionality for each certificate
- Lazy loading for optimized performance

### AI Chatbot
- Smart navigation assistance
- Auto-suggestions for common queries
- Quick action buttons
- Press Esc to close
- Contextual responses to user queries

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized layouts for all screen sizes
- Touch-friendly interactions

### Smooth Animations
- Fade-in effects on scroll
- Parallax hero section
- Hover animations on cards
- Smooth page transitions

## 📁 File Structure

```
website/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
├── netlify.toml        # Netlify configuration
└── assets/
    └── certificates/   # Certificate images
        ├── cert-01.png
        ├── cert-02.png
        ├── cert-03.png
        ├── cert-04.png
        ├── cert-05.png
        ├── cert-06.jpg
        └── cert-07.jpg
```

## 🌐 Deployment to Netlify

### Option 1: Drag and Drop
1. Go to [Netlify](https://app.netlify.com/)
2. Sign up or log in
3. Drag and drop the `website` folder onto the Netlify dashboard
4. Your site will be live in seconds!

### Option 2: Git Integration
1. Push the `website` folder to a GitHub repository
2. Connect your repository to Netlify
3. Netlify will automatically deploy on every push

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to website folder
cd website

# Deploy
netlify deploy --prod
```

## 🎯 Customization

### Update Certificate Information
Edit `index.html` and modify the certificate cards:
```html
<div class="certificate-card">
    <div class="certificate-image-wrapper">
        <img src="assets/certificates/your-cert.png" alt="Your Certificate">
        ...
    </div>
    <div class="certificate-info">
        <h3>Your Certificate Title</h3>
        <p class="certificate-issuer">Issuing Organization</p>
        ...
    </div>
</div>
```

### Change Colors
Modify CSS variables in `styles.css`:
```css
:root {
    --bg-primary: #FAF9F6;
    --accent-orange: #CD7F5E;
    /* Update other colors */
}
```

### Add More Certificates
1. Add images to `assets/certificates/`
2. Copy a certificate card in `index.html`
3. Update the image source and information

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Lazy loading images
- Optimized animations
- Debounced scroll events
- Minimal JavaScript bundle
- No external dependencies (except Google Fonts)

## 🔧 Technical Details

- **No Build Process**: Pure HTML, CSS, and JavaScript
- **No Frameworks**: Vanilla JavaScript for better performance
- **Progressive Enhancement**: Works without JavaScript
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## 📄 License

Free to use and modify for personal projects.

## 👤 Author

Gaurav Patil

---

Built with ❤️ using vanilla HTML, CSS, and JavaScript
