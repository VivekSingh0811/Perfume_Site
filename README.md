# Luxe Parfum - Premium 3D Perfume E-Commerce Site

A stunning, dark-themed luxury perfume e-commerce website featuring an interactive 3D model on the landing page.

## ✨ Features

- **Interactive 3D Model**: Purple Moon Perfume model embedded via Sketchfab on the hero section
- **Dark Modern Design**: Premium glassmorphism effects with golden accents
- **Smooth Animations**: Scroll-triggered animations and micro-interactions
- **Responsive Layout**: Fully responsive design for all devices
- **Product Gallery**: Beautiful product cards with hover effects
- **No Backend Required**: Pure frontend implementation (UI only)

## 🎨 Design Highlights

- **Color Scheme**: Dark background (#0a0a0f) with golden accents (#d4af37)
- **Typography**: Playfair Display (headings) + Inter (body text)
- **Effects**: Glassmorphism, gradients, smooth transitions
- **3D Lighting**: Multiple light sources for premium model presentation

## 🚀 How to Run

### Option 1: Simple HTTP Server (Recommended)

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have it installed)
npx serve
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Option 2: Direct File Opening

You can also simply open `index.html` in your browser, but some browsers may block the 3D model loading due to CORS restrictions. Using a local server is recommended.

## 📁 File Structure

```
Experiment/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript for interactions
└── README.md           # This file
```

## 🎮 Interactive Features

### 3D Model Viewer
- Interactive Sketchfab embed with built-in controls
- Transparent background integration
- Dark theme UI to match site design

### Navigation
- Smooth scroll to sections
- Active link highlighting
- Glassmorphism navbar with scroll effect

### Product Cards
- Hover effects with image zoom
- Quick view overlay
- Add to cart functionality (UI only)
- Cart counter updates

### Newsletter
- Email subscription form (UI only)
- Form validation

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)**: Classes, DOM manipulation
- **Sketchfab**: 3D model embedding platform

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --color-bg-primary: #0a0a0f;
    --color-accent-primary: #d4af37;
    /* ... more variables */
}
```

### 3D Model Embed
The Sketchfab iframe is embedded in `index.html`:
```html
<iframe src="https://sketchfab.com/models/.../embed?transparent=1&ui_hint=0&ui_theme=dark"></iframe>
```
You can customize the embed URL parameters on Sketchfab's website.

### Products
Update product information in `index.html`:
- Product names
- Prices
- Descriptions
- Ratings

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🌟 Performance Tips

1. The 3D model is loaded via Sketchfab CDN (optimized delivery)
2. Images use gradient backgrounds (modern and lightweight)
3. Animations use CSS transforms for GPU acceleration
4. Lazy loading for scroll animations

## 🔧 Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support

## 📝 Notes

- This is a **UI-only** implementation (no backend)
- Product images use elegant gradient backgrounds
- All interactive features are simulated (cart, newsletter, etc.)
- The 3D model is embedded from Sketchfab (Purple Moon Perfume)

## 🎯 Future Enhancements (Optional)

- Add product detail modals
- Implement shopping cart sidebar
- Add product filtering and sorting
- Create checkout flow UI
- Add more 3D models for different products
- Implement search functionality

## 📄 License

This is a demo project for educational purposes.

---

**Enjoy your premium perfume website! 🌟**
