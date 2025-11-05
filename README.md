# Candlyy - Handmade Candle Website

A beautiful, girly, and professional website for selling handmade scented candles.

## Features

- ✨ Beautiful, modern design with pink/purple theme
- 🛒 Full shopping cart functionality
- 💳 Payment options display (ready for integration)
- 🛡️ Trust badges and security indicators
- 📱 Fully responsive design
- 🎥 Video sections for showing your candle-making process
- 🖼️ Product gallery with image support

## Setup Instructions

### 1. Add Your Product Images

Create an `images` folder in the project root and add your candle images:

```
candles/
├── images/
│   ├── lavender-dreams.jpg
│   ├── vanilla-bliss.jpg
│   ├── rose-garden.jpg
│   ├── ocean-breeze.jpg
│   ├── cinnamon-spice.jpg
│   ├── jasmine-nights.jpg
│   ├── citrus-fresh.jpg
│   ├── eucalyptus-mint.jpg
│   ├── chocolate-fudge.jpg
│   ├── pine-forest.jpg
│   ├── honey-suckle.jpg
│   └── apple-cider.jpg
```

**Recommended image specifications:**
- Format: JPG or PNG
- Size: 800x800px or larger (square format works best)
- Quality: High resolution for best display

### 2. Add Your Videos

Replace the video placeholders in the HTML with your actual video embeds. You can:

**Option A: Use YouTube/Vimeo (Recommended)**
1. Upload your videos to YouTube or Vimeo
2. Get the embed code
3. Replace the video placeholders in `index.html` around line 120-140

**Option B: Host videos locally**
1. Create a `videos` folder
2. Add your video files (MP4 format recommended)
3. Update the HTML to use `<video>` tags

Example video embed code:
```html
<div class="video-card">
    <iframe 
        width="100%" 
        height="250" 
        src="YOUR_YOUTUBE_EMBED_URL" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
    </iframe>
</div>
```

### 3. Customize Products

Edit the `products` array in `script.js` to match your actual products:
- Update product names, descriptions, and prices
- Match image filenames to your actual images
- Add or remove products as needed

### 4. Add Hero Image

Replace the hero placeholder with your main banner image:
- Recommended size: 1200x600px or larger
- Add the image in the `images` folder
- Update the hero section in `index.html`

### 5. Payment Integration

Currently, the checkout button shows an alert. To integrate real payments:

**Option A: Stripe**
- Sign up at stripe.com
- Add Stripe.js to your HTML
- Create a checkout session on your backend

**Option B: PayPal**
- Sign up at paypal.com
- Add PayPal buttons or use PayPal SDK

**Option C: Other processors**
- Square, Shopify, WooCommerce, etc.

### 6. Update Contact Information

Edit the contact section in `index.html` with your:
- Email address
- Phone number
- Physical address

### 7. Update Social Media Links

Replace the social media links in the footer with your actual profiles.

## File Structure

```
candles/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Shopping cart and functionality
├── README.md          # This file
├── images/            # Product images (create this folder)
└── videos/            # Video files (optional, if hosting locally)
```

## How to Use

1. Open `index.html` in a web browser
2. The shopping cart saves to localStorage (persists across sessions)
3. All features work without a backend server
4. For production, you'll need:
   - A web hosting service
   - Backend for payment processing
   - Domain name

## Customization Tips

- **Colors**: Edit the CSS variables in `styles.css` (lines 5-15) to change the color scheme
- **Fonts**: Change the font-family in `styles.css` to use Google Fonts or custom fonts
- **Products**: Easily add/remove products in the `products` array in `script.js`
- **Layout**: All sections are modular and can be rearranged

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The cart uses localStorage, so it persists even after closing the browser
- Images should be optimized for web (compressed) for faster loading
- Videos should be hosted on YouTube/Vimeo for best performance
- For production, consider adding a backend for order processing

## Support

For questions or issues, feel free to reach out!

---

Made with ❤️ for Candlyy

