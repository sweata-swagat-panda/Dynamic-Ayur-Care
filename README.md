# Dynamic Ayur Care - Landing Page

A modern, high-conversion landing page for Dynamic Ayur Care, an Ayurvedic clinic in Berhampur led by Dr. Lilima Dash.

## Features

- **Sticky Navigation** - Always accessible booking and navigation
- **Hero Section** - Prominent display of Dr. Lilima Dash with compelling headline
- **45 Treatment Cards** - Interactive hover effects showcasing Ayurvedic treatments
- **Panchakarma Timeline** - Step-by-step interactive visualization
- **Doctor Profile** - Professional presentation of expertise and philosophy
- **Testimonial Slider** - Auto-rotating patient success stories
- **Clinic Gallery** - Showcase of healing environment
- **Contact Section** - Easy booking via phone or email
- **Fully Responsive** - Works on all devices (320px to 2560px)
- **WCAG AA Compliant** - Accessible to all users
- **Performance Optimized** - Fast loading and smooth animations

## Setup Instructions

### Quick Start

1. **Add Your Images**
   - Replace `doctor-photo.jpg` with Dr. Lilima Dash's professional photo
   - Replace `clinic-poster.jpg` with the clinic poster image
   - Recommended image sizes:
     - Doctor photo: 600x800px (portrait)
     - Clinic poster: 1200x800px (landscape)

2. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or build process required!

### File Structure

```
dynamic-ayur-care/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Interactive functionality
├── doctor-photo.jpg    # Dr. Lilima Dash's photo (add this)
├── clinic-poster.jpg   # Clinic poster (add this)
└── README.md          # This file
```

## Customization

### Update Contact Information

The contact details are already set in the HTML:
- **Phone**: 7381572954
- **Email**: lilimadash67@gmail.com
- **Address**: Opp. SBI Lochapada Branch, Berhampur-760001

To change these, edit the contact section in `index.html`.

### Add More Treatments

Edit the `treatments` array in `script.js`:

```javascript
const treatments = [
    { 
        id: 46, 
        name: 'Your Treatment', 
        category: 'Therapy', 
        benefits: ['Benefit 1', 'Benefit 2', 'Benefit 3'] 
    },
    // ... more treatments
];
```

### Add More Testimonials

Edit the `testimonials` array in `script.js`:

```javascript
const testimonials = [
    {
        id: 6,
        name: 'Patient Name',
        treatment: 'Treatment Name',
        quote: 'Their testimonial quote here...',
        rating: 5
    },
    // ... more testimonials
];
```

### Customize Colors

Edit CSS custom properties in `styles.css`:

```css
:root {
    --color-primary-green: #2D5016;
    --color-primary-gold: #B8860B;
    --color-primary-off-white: #FAF9F6;
    /* ... more colors */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- ✓ WCAG 2.1 Level AA compliant
- ✓ Full keyboard navigation
- ✓ Screen reader optimized
- ✓ ARIA labels and landmarks
- ✓ Color contrast compliant
- ✓ Focus indicators
- ✓ Skip to main content link
- ✓ Reduced motion support

## Performance

- Static HTML/CSS/JS (no build process)
- Optimized animations (60fps)
- Lazy loading for images
- Minimal dependencies
- Fast load times

## Deployment to GitHub Pages

### 🚀 Quick Deploy (No Git Installation Required)

**See `DEPLOYMENT-GUIDE.md` for complete step-by-step instructions!**

**Quick Steps:**
1. Create a GitHub account at https://github.com
2. Create a new public repository named `dynamic-ayur-care`
3. Upload all files via web interface
4. Enable GitHub Pages in Settings → Pages
5. Your site is live at `https://YOUR-USERNAME.github.io/dynamic-ayur-care/`

### Alternative Hosting Options

**Netlify (Easiest):**
- Drag and drop folder to [Netlify Drop](https://app.netlify.com/drop)
- Instant deployment with HTTPS

**Vercel:**
- Upload to https://vercel.com
- Connect GitHub or upload directly

**Traditional Hosting:**
- Upload all files to any web hosting service

## Support

For questions or issues, contact:
- **Email**: lilimadash67@gmail.com
- **Phone**: 7381572954

## License

© 2024 Dynamic Ayur Care. All rights reserved.

---

**Built with care for authentic Ayurvedic healing** 🌿
