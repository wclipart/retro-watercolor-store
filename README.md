# Retro Watercolor Clipart Store

A beautiful retro 80s-90s styled e-commerce website for selling watercolor clipart assets. Built with vanilla HTML/CSS/JS, deployable to Netlify, with future Supabase backend integration capability.

## ✨ Features

- **Retro 80s-90s Design** - Watercolor aesthetics with pastel colors and smooth animations
- **6 Product Categories** - Flowers, Nature, Animals, People, Objects, Patterns
- **12 Demo Products** - Placeholder products with realistic data
- **Shopping Cart** - Add/remove items, quantity control, price calculation
- **Responsive Design** - Mobile-first, works on all devices
- **Custom Paintbrush Cursor** - Fun interactive element
- **Watercolor Loading Spinner** - Smooth page load experience
- **SEO Optimized** - Meta tags, semantic HTML, sitemap
- **Supabase-Ready** - Code structure prepared for backend integration

## 🚀 Quick Start

### Local Development

1. Clone or download the repository:
```bash
git clone https://github.com/wclipart/retro-watercolor-store.git
cd retro-watercolor-store
```

2. Open `index.html` in your browser, or use a local server:

Using Python:
```bash
python -m http.server 8000
```

Using Node.js (with serve):
```bash
npx serve .
```

3. Visit `http://localhost:8000`

### Deploy to Netlify

1. Push to GitHub:
```bash
git add .
git commit -m "Initial commit: Retro watercolor clipart store"
git remote add origin https://github.com/wclipart/retro-watercolor-store.git
git push -u origin main
```

2. Go to [Netlify](https://netlify.com) and sign up/login

3. Click "Add new site" → "Import an existing project"

4. Select your GitHub repository

5. Deploy settings (no build command needed):
   - Build command: (leave empty)
   - Publish directory: (leave empty, or use root)

6. Click "Deploy site"

Your site will be available at: `https://retro-watercolor-store.netlify.app`

## 📁 Project Structure

```
retro-watercolor-store/
├── index.html          # Homepage
├── gallery.html        # Product gallery with filters
├── product.html        # Product detail page
├── cart.html           # Shopping cart
├── about.html          # About page
├── contact.html        # Contact form
├── 404.html            # Custom 404 page
├── robots.txt          # SEO robots file
├── sitemap.xml         # XML sitemap
├── assets/
│   ├── css/
│   │   ├── variables.css   # Color palette & fonts
│   │   ├── reset.css       # CSS reset
│   │   ├── main.css        # Global styles & components
│   │   ├── components.css  # Reusable UI components
│   │   └── pages.css       # Page-specific styles
│   ├── js/
│   │   ├── data.js         # Product data (12 items)
│   │   ├── cart.js         # Cart functionality
│   │   └── main.js         # UI interactions & animations
│   └── images/
│       ├── products/       # Product images
│       └── ui/             # UI elements
└── README.md
```

## 🎨 Design System

### Color Palette
- Pink: `#FFB6C1` / `#FF69B4`
- Mint: `#98FB98` / `#3CB371`
- Peach: `#FFDAB9` / `#FFA07A`
- Lavender: `#E6E6FA` / `#9370DB`
- Cream: `#FFFDD0`
- Coral: `#FF7F50`

### Typography
- Display: "Pacifico" (logo, headings)
- Body: "Quicksand" (readable, friendly)
- Handwritten: "Caveat" (prices, accents)

### Features
- Smooth animations & transitions
- Watercolor texture overlays
- Custom paintbrush cursor
- Mobile-responsive navigation
- Lazy loading images

## 🔒 Supabase Integration (Future)

The code is structured to easily add Supabase backend:

```javascript
// Current: Static data
const products = [...];

// Future: Supabase data
const { data: products } = await supabase.from('products').select('*');
```

## 📱 Responsive Breakpoints

- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: < 768px

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, flexbox/grid
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Google Fonts** - Pacifico, Quicksand, Caveat
- **Unsplash** - Demo product images

## 📈 SEO Features

- Semantic HTML structure
- Meta tags (title, description, keywords)
- Open Graph tags for social sharing
- XML sitemap
- Robots.txt
- Alt text for all images
- Clean URLs

## 🔐 Security Features

- HTTPS (Netlify default)
- Content Security Policy (CSP)
- Input validation on forms
- XSS protection
- No sensitive data in frontend

## 📊 Performance

- Lazy loading images
- Smooth animations (60fps)
- Minified-ready CSS/JS
- No external frameworks
- Global CDN (Netlify)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for demonstration purposes. All product images are from Unsplash.

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com) for beautiful demo images
- [Google Fonts](https://fonts.google.com) for amazing typography
- [Netlify](https://netlify.com) for free hosting

---

Made with 💕 and lots of coffee ☕

© 2025 RetroClips Store
