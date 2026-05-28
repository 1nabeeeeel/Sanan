# UAE Corporate Gifts & Branding Website

A premium, modern, fully responsive corporate website built with clean HTML5, CSS3, and JavaScript. Designed specifically for UAE-based companies providing corporate gifts, promotional items, printing, signage, and comprehensive branding solutions.

## 📁 File Structure

```
/workspace/
├── index.html          # Main HTML file
├── style.css           # Complete styling
├── main.js             # JavaScript functionality
├── images/             # Folder for your images
├── contact.php         # PHP contact form handler
└── README.md           # This file
```

## 🚀 Quick Start

1. **Upload to Hostinger**: Upload all files to your `public_html` folder
2. **Add Your Images**: Place your images in the `images/` folder
3. **Customize Content**: Edit the placeholder text in `index.html`
4. **Configure Contact Form**: Update email settings in `contact.php`

## 🎨 Customization Guide

### 1. Company Information

Open `index.html` and search for these placeholders to update:

- **Company Name**: Search for "Your Company Name"
- **Phone Number**: Search for "+971 XX XXX XXXX"
- **Email**: Search for "info@yourcompany.com"
- **Address**: Search for "Your Business Address, Dubai, UAE"
- **WhatsApp**: Search for "971XXXXXXXXX" (update in two places)

### 2. Logo

Replace your logo image:
1. Save your logo as `logo.png` in the `images/` folder
2. Recommended size: 200x60px (transparent background PNG)
3. The website will automatically use it

### 3. Images Required

Place these images in the `images/` folder:

**Hero Section:**
- `hero-1.jpg` (1920x1080px)
- `hero-2.jpg` (1920x1080px)
- `hero-3.jpg` (1920x1080px)

**About Section:**
- `about-main.jpg` (600x500px)
- `about-secondary.jpg` (300x400px)

**Products:**
- `product-1.jpg` through `product-8.jpg` (400x300px each)

**Portfolio:**
- `portfolio-1.jpg` through `portfolio-6.jpg` (500x400px each)

**Clients:**
- `client-1.png` through `client-6.png` (200x100px each, transparent PNG)

**Testimonials:**
- `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg` (100x100px circular)

**Other:**
- `favicon.png` (32x32px)
- `apple-touch-icon.png` (182x182px)
- `og-image.jpg` (1200x630px for social sharing)

### 4. Color Scheme

Edit colors in `style.css` under `:root`:

```css
:root {
    --primary-color: #01335B;      /* Deep Navy Blue - Change this */
    --accent-color: #BD9358;       /* Premium Gold - Change this */
    /* ... other colors */
}
```

### 5. Social Media Links

In `index.html`, find and update these links:
```html
<a href="https://facebook.com/yourpage" class="social-icon">
<a href="https://instagram.com/yourpage" class="social-icon">
<a href="https://linkedin.com/company/yourpage" class="social-icon">
<a href="https://twitter.com/yourpage" class="social-icon">
```

### 6. Google Maps

Update the map iframe in the Contact section:
1. Go to Google Maps
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in `index.html`

### 7. SEO Optimization

Update meta tags in `index.html` `<head>` section:

```html
<title>Your Company Name | Corporate Gifts UAE</title>
<meta name="description" content="Your unique description...">
<meta name="keywords" content="your, keywords, here">
```

Also update:
- Open Graph tags (for Facebook/LinkedIn)
- Twitter Card tags
- Schema.org markup (JSON-LD at bottom of head)

## ✨ Features Included

- ✅ Fully Responsive (Mobile, Tablet, Desktop)
- ✅ Sticky Header with Scroll Effect
- ✅ Hero Slider with Auto-play
- ✅ WhatsApp Floating Button
- ✅ Scroll to Top Button
- ✅ Product Filter System
- ✅ Testimonials Slider
- ✅ Animated Statistics Counter
- ✅ Contact Form with Validation
- ✅ Google Maps Integration
- ✅ Smooth Scroll Animations
- ✅ SEO Optimized
- ✅ Fast Loading Speed
- ✅ Modern UI/UX Design
- ✅ Professional Dubai Corporate Style

## 📱 Mobile Responsive

The website is fully responsive and tested on:
- Desktop (1920px+)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🔧 Browser Compatibility

Tested and compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📧 Contact Form Setup

The contact form requires PHP. Update `contact.php` with your email:

```php
$to = "your-email@yourcompany.com";  // Change this
```

For Hostinger hosting, the form will work automatically. For other hosts, ensure PHP is enabled.

## 🎯 Performance Tips

1. **Optimize Images**: Use tools like TinyPNG or Squoosh to compress images
2. **Enable Gzip**: Add to `.htaccess` on Hostinger
3. **Browser Caching**: Already configured in the code
4. **Minify CSS/JS**: Optional for production (use online minifiers)

## 🔐 Security Notes

- Form validation is implemented on both client and server side
- reCAPTCHA can be added for spam protection
- HTTPS is recommended (free SSL available on Hostinger)

## 📊 Analytics

To add Google Analytics:
1. Get your tracking code from Google Analytics
2. Paste it before `</head>` in `index.html`

## 🌟 Advanced Customizations

### Add More Services
Copy a service card div in the Services section and update content.

### Add More Products
Copy a product card div and update:
- Image source
- Category attribute
- Title and description

### Change Font
Update Google Fonts link in `<head>` and change CSS variables:
```css
--font-primary: 'New Font', sans-serif;
--font-heading: 'New Heading Font', serif;
```

## 🆘 Troubleshooting

**Images not showing?**
- Check file names are exact (case-sensitive)
- Verify images are in the `images/` folder
- Check file paths in HTML

**Form not sending?**
- Ensure PHP is enabled on your host
- Check email address in `contact.php`
- Check spam folder

**Styles not loading?**
- Clear browser cache (Ctrl+F5)
- Check file path to `style.css`
- Verify file permissions (644)

## 📞 Support

For customization help or issues, refer to:
- W3Schools for HTML/CSS basics
- MDN Web Docs for advanced features
- Hostinger support for hosting issues

## 📄 License

This template is free to use for your business website.

---

**Built with ❤️ for UAE Businesses**

*Premium Corporate Gifts & Branding Solutions*
