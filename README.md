# 🌿 Herbion Clone — React.js Organic Store

Herbion Naturals (pk.herbion.com) jaisi complete website — React.js frontend + WordPress/WooCommerce backend ready.

---

## 🚀 Setup (3 Commands)

```bash
npm install
npm run dev
# Open: http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── AnnouncementBar.jsx   # Green top bar with marquee
│   ├── Navbar.jsx            # Mega menu navbar
│   ├── CartDrawer.jsx        # Slide-in cart
│   ├── ProductCard.jsx       # Product cards with quick view
│   └── Footer.jsx            # Full footer
├── pages/
│   ├── Home.jsx              # Full homepage
│   ├── Shop.jsx              # Shop with filters
│   ├── About.jsx             # About page
│   ├── Blog.jsx              # Blog listing
│   └── Contact.jsx           # Contact form
├── context/CartContext.jsx   # Cart state
├── data/data.js              # Static data (replace with API)
└── styles/global.css         # Design system
```

---

## 🔗 WordPress + WooCommerce Backend Connect Karna

### Step 1: WordPress Install Karo
- Hostinger/SiteGround pe WordPress install karo
- WooCommerce plugin install karo
- Products add karo

### Step 2: WooCommerce REST API Key Banao
```
WooCommerce → Settings → Advanced → REST API → Add Key
Permission: Read/Write
```

### Step 3: `src/data/data.js` replace karo API se

```javascript
// Install WooCommerce API package:
// npm install @woocommerce/woocommerce-rest-api

import WooCommerceRestApi from "@woocommerce/woocommerce-rest-api";

const api = new WooCommerceRestApi({
  url: "https://your-wordpress-site.com",
  consumerKey: "ck_XXXXXXXXXXXXXXXX",
  consumerSecret: "cs_XXXXXXXXXXXXXXXX",
  version: "wc/v3"
});

// Products fetch karna:
export const fetchNewArrivals = async () => {
  const { data } = await api.get("products", {
    per_page: 8,
    orderby: "date",
    order: "desc",
  });
  return data;
};

export const fetchBestSellers = async () => {
  const { data } = await api.get("products", {
    per_page: 8,
    orderby: "popularity",
  });
  return data;
};
```

### Step 4: WooCommerce Product Structure (same as our data):
```javascript
// WooCommerce API returns:
product.id          // ✅ same
product.name        // ✅ same
product.price       // ✅ same (string, convert: Number(product.price))
product.images[0].src  // image URL
product.average_rating  // rating
product.rating_count    // reviews count
product.on_sale     // boolean
product.regular_price   // original price
product.sale_price      // sale price
product.stock_status    // "instock" or "outofstock"
```

### Step 5: Cart → WooCommerce Store API
```javascript
// Add to cart
POST https://yoursite.com/wp-json/wc/store/v1/cart/add-item
{ "id": productId, "quantity": 1 }

// Get cart
GET https://yoursite.com/wp-json/wc/store/v1/cart

// Checkout
POST https://yoursite.com/wp-json/wc/store/v1/checkout
```

### Step 6: Required WordPress Plugins
- WooCommerce ✅
- JWT Authentication for WP REST API
- WP CORS (Allow React domain)
- Yoast SEO (for SEO meta in API)

### Step 7: CORS Setup
WordPress `functions.php` mein add karo:
```php
function add_cors_headers() {
    header("Access-Control-Allow-Origin: https://your-react-site.com");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
}
add_action('init', 'add_cors_headers');
```

---

## 🌐 Deployment

**React Frontend:**
```bash
npm run build
# dist/ folder ko Vercel/Netlify pe deploy karo (FREE)
```

**WordPress Backend:**
- Hostinger Business Plan (Rs 500/month)
- ya SiteGround

---

## 🎨 Customize Karna

Colors change karo `src/styles/global.css` mein:
```css
--green: #3a7d44;       /* Primary green */
--green-dark: #2d6235;  /* Dark green */
--green-light: #e8f4ea; /* Light bg */
```

---

Made for Pakistani Organic Brands 🇵🇰
