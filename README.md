# Focentra AI Website

Professional website for Focentra AI - AEO (AI Engine Optimization) and GTM Engineering services.

## Tech Authority Design

Built with a dark, code-inspired aesthetic that demonstrates technical expertise and appeals to B2B SaaS audiences.

## Features

### SEO & LLM Optimization
- ✅ Complete structured data (JSON-LD) for Organization and Services
- ✅ FAQ schema for featured snippets
- ✅ OpenGraph and Twitter meta tags
- ✅ Robots.txt optimized for AI crawlers (ChatGPT, Claude, Perplexity, Gemini)
- ✅ XML sitemap for search engines
- ✅ Semantic HTML structure for AI parsing

### Service Positioning
- ✅ Separate sections for AEO and GTM Engineering
- ✅ Clear value propositions for each service
- ✅ Distinct conversion paths
- ✅ Professional testimonials and proof points

### Technical Implementation
- ✅ Mobile-first responsive design
- ✅ Performance optimized (CSS Grid, minimal JavaScript)
- ✅ Accessibility features (ARIA labels, keyboard navigation)
- ✅ Progressive enhancement
- ✅ Cross-browser compatibility

### Design Elements
- ✅ Tech Authority aesthetic with dark mode
- ✅ Code-inspired typography (JetBrains Mono)
- ✅ Gradient accents and subtle animations
- ✅ Professional hover effects and transitions
- ✅ Scroll-triggered animations for engagement

## File Structure

```
focentra-website/
├── index.html          # Main HTML with full SEO optimization
├── styles.css          # Tech Authority CSS with dark theme
├── script.js           # Interactive JavaScript features
├── robots.txt          # AI crawler permissions
├── sitemap.xml         # Search engine sitemap
└── README.md           # Documentation
```

## Deployment

### Option 1: Vercel (Recommended)
1. Initialize git repository: `git init`
2. Add files: `git add .`
3. Commit: `git commit -m "Initial Focentra AI website"`
4. Connect to Vercel and deploy

### Option 2: Manual Upload
Upload all files to any web host, ensuring proper MIME types for .xml and .txt files.

## SEO Configuration

### Core Web Vitals
- Optimized images and fonts
- Minimal JavaScript for fast loading
- CSS Grid for efficient layouts
- Preconnect to Google Fonts

### AEO Optimization
- Structured data for AI discovery
- Semantic content organization
- FAQ schema for voice search
- Intent-focused keyword targeting

## Analytics Setup

Add your tracking code to `script.js` in the `FocentraAI.trackConversion` function:

```javascript
// Google Analytics 4
gtag('event', 'conversion', {
    'event_category': 'engagement',
    'event_label': type,
    'value': value
});
```

## Content Updates

### Adding Testimonials
Update the `.testimonials-grid` section in `index.html` with new testimonial cards.

### Service Updates
Modify the AEO and GTM sections as needed while maintaining the structured data schema.

### Contact Information
Update email links and contact methods in the contact section.

## Performance Notes

- Uses CSS Grid and Flexbox for layouts
- Implements lazy loading for animations
- Optimized for Core Web Vitals
- Minimal dependencies (only Google Fonts)

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## License

Proprietary - Focentra AI Website

---

**Built with Claude Code** - Demonstrating AI-powered development capabilities.