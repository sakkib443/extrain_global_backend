/**
 * Extrain Global — seed script
 * Inserts 7 genuine categories + 20 genuine products into the NEW database.
 * Reads DATABASE_URL from .env (do NOT hardcode the old cluster).
 *
 * Run:  node seedExtrain.js
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
    console.error('❌ DATABASE_URL missing in .env');
    process.exit(1);
}

// ── Inline schemas (plain — no pre-save hooks, so we compute slug/sku/discount manually) ──
const Category = mongoose.model('Category', new mongoose.Schema({
    name: String, slug: String, description: String, icon: String, image: String, banner: String,
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    level: { type: Number, default: 0 }, order: Number,
    isActive: { type: Boolean, default: true }, isFeatured: { type: Boolean, default: false },
    showInMenu: { type: Boolean, default: true }, showInHome: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false }, productCount: { type: Number, default: 0 },
}, { timestamps: true }));

const Product = mongoose.model('Product', new mongoose.Schema({
    name: String, slug: String, sku: String, description: String, tagline: String,
    priceType: String, productType: String, price: Number, originalPrice: Number, discount: Number,
    thumbnail: String, images: [String],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    subcategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    country: String, variants: { type: Array, default: [] }, stock: Number,
    status: String, visibility: String, isDeleted: Boolean,
    tags: [String], colors: [String], colorHex: [String], sizes: [String], aiLabels: [String],
    rating: Number, reviewCount: Number, totalSold: Number, viewCount: Number,
    likeCount: Number, commentCount: Number, shareCount: Number, wishlistCount: Number,
}, { timestamps: true }));

const img = (id) => `https://images.unsplash.com/photo-${id}?w=800&q=80`;

// ── 7 Categories ──
const categories = [
    { name: 'Electronics',            icon: '💻', order: 1, isFeatured: true,  description: 'Laptops, audio, and electronic devices sourced globally.' },
    { name: 'Mobile & Gadgets',       icon: '📱', order: 2, isFeatured: true,  description: 'Smartphones, power banks, and smart gadgets.' },
    { name: 'Watches & Accessories',  icon: '⌚', order: 3, isFeatured: false, description: 'Smartwatches, classic watches, and accessories.' },
    { name: 'Fashion & Apparel',      icon: '👕', order: 4, isFeatured: true,  description: 'Shoes, jackets, bags, and everyday fashion.' },
    { name: 'Home & Kitchen',         icon: '🏠', order: 5, isFeatured: false, description: 'Kitchenware, appliances, and home essentials.' },
    { name: 'Health & Beauty',        icon: '💄', order: 6, isFeatured: false, description: 'Skincare, fragrances, and personal care.' },
    { name: 'Sports & Fitness',       icon: '🏋️', order: 7, isFeatured: false, description: 'Fitness gear and outdoor equipment.' },
];

// ── 20 genuine products (category by NAME, resolved to _id after insert) ──
const productData = [
    // Electronics
    { cat: 'Electronics', name: 'Apple MacBook Air M2 13-inch 256GB', price: 135000, originalPrice: 152000, country: 'USA',
      img: '1496181133206-80ce9b88a853', tags: ['apple','macbook','laptop','m2'], colors: ['Midnight','Starlight','Space Gray'], stock: 18, rating: 4.9, reviewCount: 142, totalSold: 268, viewCount: 6400,
      tagline: 'Featherlight power, all-day battery',
      description: 'Apple MacBook Air with the M2 chip, 13.6-inch Liquid Retina display, 8GB unified memory and 256GB SSD. Fanless, silent, and up to 18 hours of battery life.' },
    { cat: 'Electronics', name: 'Sony WH-1000XM5 Wireless Headphones', price: 28000, originalPrice: 35000, country: 'China',
      img: '1505740420928-5e560c06d30e', tags: ['sony','headphones','wireless','noise-cancelling','audio'], colors: ['Black','Silver'], stock: 35, rating: 4.8, reviewCount: 312, totalSold: 567, viewCount: 9200,
      tagline: 'Industry-leading noise cancellation',
      description: 'Sony WH-1000XM5 over-ear headphones with best-in-class noise cancelling, 30-hour battery, multipoint Bluetooth, and crystal-clear hands-free calling.' },
    { cat: 'Electronics', name: 'JBL Flip 6 Portable Bluetooth Speaker', price: 12500, originalPrice: 15000, country: 'China',
      img: '1608043152269-423dbba4e7e1', tags: ['jbl','speaker','bluetooth','portable','audio'], colors: ['Black','Blue','Red'], stock: 50, rating: 4.6, reviewCount: 198, totalSold: 712, viewCount: 5300,
      tagline: 'Bold sound, IP67 waterproof',
      description: 'JBL Flip 6 delivers powerful JBL Original Pro Sound with a 2-way speaker system. IP67 waterproof and dustproof, 12 hours of playtime, and PartyBoost pairing.' },
    { cat: 'Electronics', name: 'Logitech MX Master 3S Wireless Mouse', price: 9500, originalPrice: 11500, country: 'China',
      img: '1527814050087-3793815479db', tags: ['logitech','mouse','wireless','productivity'], colors: ['Graphite','Pale Gray'], stock: 44, rating: 4.7, reviewCount: 156, totalSold: 389, viewCount: 4100,
      tagline: 'Precision for power users',
      description: 'Logitech MX Master 3S with 8K DPI tracking on any surface, quiet clicks, MagSpeed electromagnetic scrolling, and multi-device Flow across computers.' },

    // Mobile & Gadgets
    { cat: 'Mobile & Gadgets', name: 'Apple iPhone 15 Pro Max 256GB', price: 152000, originalPrice: 175000, country: 'USA',
      img: '1695048133142-1a20484d2569', tags: ['iphone','apple','smartphone','mobile','5g'], colors: ['Natural Titanium','Blue Titanium','White Titanium'], stock: 25, rating: 4.8, reviewCount: 256, totalSold: 342, viewCount: 12200,
      tagline: 'Titanium. A17 Pro. Unstoppable.',
      description: 'Apple iPhone 15 Pro Max with aerospace-grade titanium design, A17 Pro chip, 48MP main camera with 5x telephoto, USB-C, and the Action button.' },
    { cat: 'Mobile & Gadgets', name: 'Samsung Galaxy S24 Ultra 5G 12/256GB', price: 138000, originalPrice: 158000, country: 'China',
      img: '1511707171634-5f897ff02aa9', tags: ['samsung','galaxy','smartphone','mobile','5g','android'], colors: ['Titanium Black','Titanium Gray','Titanium Violet'], stock: 30, rating: 4.7, reviewCount: 189, totalSold: 298, viewCount: 9800,
      tagline: 'Galaxy AI is here',
      description: 'Samsung Galaxy S24 Ultra with a 6.8-inch QHD+ Dynamic AMOLED display, built-in S Pen, 200MP camera, Snapdragon 8 Gen 3, and Galaxy AI features.' },
    { cat: 'Mobile & Gadgets', name: 'Anker PowerCore 20000mAh Power Bank', price: 3500, originalPrice: 4800, country: 'China',
      img: '1609091839311-d5365f9ff1c5', tags: ['anker','powerbank','charger','portable','gadget'], colors: ['Black'], stock: 90, rating: 4.6, reviewCount: 421, totalSold: 1340, viewCount: 7600,
      tagline: 'Charge more, worry less',
      description: 'Anker PowerCore 20000mAh portable charger with 20W USB-C Power Delivery, charges an iPhone up to 4 times, with PowerIQ for high-speed safe charging.' },

    // Watches & Accessories
    { cat: 'Watches & Accessories', name: 'Samsung Galaxy Watch 6 Classic 47mm', price: 32000, originalPrice: 38000, country: 'China',
      img: '1523275335684-37898b6baf30', tags: ['samsung','smartwatch','watch','wearable'], colors: ['Black','Silver'], stock: 40, rating: 4.5, reviewCount: 89, totalSold: 215, viewCount: 3100,
      tagline: 'Rotating bezel is back',
      description: 'Samsung Galaxy Watch 6 Classic with a physical rotating bezel, advanced sleep and heart-rate tracking, body composition analysis, and Wear OS.' },
    { cat: 'Watches & Accessories', name: 'Casio G-Shock GA-2100 Carbon Core', price: 12000, originalPrice: 14500, country: 'China',
      img: '1524592094714-0f0654e20314', tags: ['casio','g-shock','watch','analog'], colors: ['Black','Navy'], stock: 60, rating: 4.7, reviewCount: 134, totalSold: 456, viewCount: 4400,
      tagline: 'Tough, slim, iconic',
      description: 'Casio G-Shock GA-2100 with Carbon Core Guard structure, 200m water resistance, shock resistance, and the slim octagonal "CasiOak" design.' },
    { cat: 'Watches & Accessories', name: 'Ray-Ban Aviator Classic Sunglasses', price: 8500, originalPrice: 11000, country: 'UAE',
      img: '1511499767150-a48a237f0083', tags: ['ray-ban','sunglasses','aviator','accessories'], colors: ['Gold/Green','Silver/Blue'], stock: 38, rating: 4.6, reviewCount: 97, totalSold: 312, viewCount: 5200,
      tagline: 'Timeless aviator style',
      description: 'Ray-Ban Aviator Classic with 100% UV protection, durable metal frame, and crystal lenses — the original aviator that defined a category.' },

    // Fashion & Apparel
    { cat: 'Fashion & Apparel', name: 'Nike Air Max 270 React Running Shoes', price: 8500, originalPrice: 12000, country: 'China',
      img: '1542291026-7eec264c27ff', tags: ['nike','shoes','running','sneakers','sports'], colors: ['Red','White','Black'], sizes: ['40','41','42','43','44'], stock: 60, rating: 4.6, reviewCount: 234, totalSold: 890, viewCount: 7800,
      tagline: 'Ultimate comfort meets style',
      description: 'Nike Air Max 270 React with plush React foam, the largest Max Air unit for all-day cushioning, and a breathable mesh upper in a bold colorway.' },
    { cat: 'Fashion & Apparel', name: 'Premium Cotton Casual Jacket for Men', price: 3200, originalPrice: 4500, country: 'China',
      img: '1551028719-00167b16eac5', tags: ['jacket','men','casual','cotton','fashion'], colors: ['Navy','Olive','Black'], sizes: ['M','L','XL','XXL'], stock: 50, rating: 4.3, reviewCount: 45, totalSold: 320, viewCount: 4100,
      tagline: 'Effortless everyday layering',
      description: 'A modern slim-fit cotton jacket with a soft brushed lining, multiple pockets, and durable stitching — built for everyday casual wear.' },
    { cat: 'Fashion & Apparel', name: 'Genuine Leather Travel Duffle Bag', price: 4500, originalPrice: 6200, country: 'UAE',
      img: '1553062407-98eeb64c6a62', tags: ['bag','leather','travel','duffle','luggage'], colors: ['Brown','Black'], stock: 30, rating: 4.7, reviewCount: 67, totalSold: 178, viewCount: 2400,
      tagline: 'Luxury travel companion',
      description: 'Handcrafted full-grain leather duffle bag with solid brass hardware, a spacious main compartment, and a detachable shoulder strap for weekend trips.' },

    // Home & Kitchen
    { cat: 'Home & Kitchen', name: 'Stainless Steel Kitchen Knife Set (5 Pieces)', price: 2800, originalPrice: 3800, country: 'China',
      img: '1593618998160-e34014e67546', tags: ['kitchen','knife','cooking','stainless-steel'], colors: ['Silver'], stock: 45, rating: 4.4, reviewCount: 78, totalSold: 456, viewCount: 3600,
      tagline: 'Chef-grade kitchen essentials',
      description: 'Professional 5-piece knife set forged from high-carbon stainless steel, with ergonomic non-slip handles and a precision-ground edge for clean cuts.' },
    { cat: 'Home & Kitchen', name: 'Nespresso Essenza Mini Coffee Machine', price: 9500, originalPrice: 12500, country: 'UAE',
      img: '1517668808822-9ebb02f2a0e6', tags: ['nespresso','coffee','machine','kitchen','appliance'], colors: ['Black','White'], stock: 28, rating: 4.6, reviewCount: 112, totalSold: 234, viewCount: 4900,
      tagline: 'Barista coffee at home',
      description: 'Nespresso Essenza Mini — one of the smallest espresso machines, with a 19-bar pump, fast heat-up, and two programmable cup sizes for rich crema coffee.' },
    { cat: 'Home & Kitchen', name: 'Digital Air Fryer 4.5L Oil-Free', price: 6500, originalPrice: 8500, country: 'China',
      img: '1585515320310-259814833e62', tags: ['air-fryer','kitchen','appliance','cooking','healthy'], colors: ['Black'], stock: 42, rating: 4.5, reviewCount: 203, totalSold: 678, viewCount: 6100,
      tagline: 'Crispy food, 90% less oil',
      description: '4.5L digital air fryer with 8 preset programs, a touchscreen display, and rapid air circulation for crispy fries, wings, and roasts with little to no oil.' },

    // Health & Beauty
    { cat: 'Health & Beauty', name: 'Natural Organic Skincare Gift Set', price: 3500, originalPrice: 4800, country: 'UAE',
      img: '1556228578-0d85b1a4d571', tags: ['skincare','organic','beauty','natural','gift'], colors: [], stock: 55, rating: 4.6, reviewCount: 123, totalSold: 678, viewCount: 5800,
      tagline: 'Glow naturally, every day',
      description: 'A complete organic skincare set — gentle cleanser, hydrating toner, vitamin serum, and moisturizer made with botanical extracts and free of parabens.' },
    { cat: 'Health & Beauty', name: 'Luxury Eau de Parfum for Men & Women 100ml', price: 4200, originalPrice: 5800, country: 'UAE',
      img: '1541643600914-78b084683601', tags: ['perfume','fragrance','parfum','beauty','unisex'], colors: [], stock: 48, rating: 4.5, reviewCount: 88, totalSold: 290, viewCount: 4300,
      tagline: 'A signature scent that lasts',
      description: 'A long-lasting 100ml Eau de Parfum with warm amber, fresh citrus top notes, and a woody base — an elegant unisex fragrance for day or evening wear.' },

    // Sports & Fitness
    { cat: 'Sports & Fitness', name: 'Professional Yoga Mat with Carrying Strap', price: 1800, originalPrice: 2500, country: 'China',
      img: '1601925260368-ae2f83cf8b7f', tags: ['yoga','mat','fitness','sports','exercise'], colors: ['Purple','Blue','Green'], stock: 80, rating: 4.5, reviewCount: 189, totalSold: 1234, viewCount: 8900,
      tagline: 'Grip, cushion, balance',
      description: 'Extra-thick 6mm non-slip TPE yoga mat with body-alignment lines, eco-friendly and odor-free, including a carrying strap for studio or home workouts.' },
    { cat: 'Sports & Fitness', name: 'Adjustable Dumbbell Set 20kg (Pair)', price: 6500, originalPrice: 8500, country: 'China',
      img: '1638536532686-d610adfc8e5c', tags: ['dumbbell','fitness','gym','weights','strength'], colors: ['Black'], stock: 35, rating: 4.6, reviewCount: 145, totalSold: 412, viewCount: 5400,
      tagline: 'A whole gym in two handles',
      description: 'Adjustable dumbbell set covering 2kg to 20kg per hand, with quick weight selection, anti-roll hex plates, and a comfortable knurled grip for full-body training.' },
];

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

async function seed() {
    try {
        await mongoose.connect(DATABASE_URL);
        console.log('✅ Connected to MongoDB:', DATABASE_URL.replace(/:[^:@]+@/, ':****@'));

        // Fresh start
        await Category.deleteMany({});
        await Product.deleteMany({});
        console.log('🧹 Cleared existing categories & products');

        // Insert categories
        const catDocs = categories.map((c, i) => ({
            ...c,
            slug: slugify(c.name),
            level: 0,
            isActive: true,
            showInMenu: true,
            showInHome: true,
            isDeleted: false,
            productCount: 0,
        }));
        const insertedCats = await Category.insertMany(catDocs);
        const catMap = {};
        insertedCats.forEach((c) => { catMap[c.name] = c._id; });
        console.log(`📂 Inserted ${insertedCats.length} categories: ${insertedCats.map(c => c.name).join(', ')}`);

        // Build products
        const now = Date.now();
        const products = productData.map((p, i) => {
            const discount = p.originalPrice && p.originalPrice > p.price
                ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
            return {
                name: p.name,
                slug: `${slugify(p.name)}-${now}-${i}`,
                sku: `EXG-${now}-${String(i + 1).padStart(3, '0')}`,
                description: p.description,
                tagline: p.tagline || 'Lower price than others but quality higher',
                priceType: 'fixed',
                productType: 'simple',
                price: p.price,
                originalPrice: p.originalPrice || null,
                discount,
                thumbnail: img(p.img),
                images: [img(p.img)],
                category: catMap[p.cat],
                country: p.country || '',
                variants: [],
                stock: p.stock ?? 25,
                status: 'active',
                visibility: 'visible',
                isDeleted: false,
                tags: p.tags || [],
                colors: p.colors || [],
                colorHex: [],
                sizes: p.sizes || [],
                aiLabels: p.tags || [],
                rating: p.rating ?? 4.5,
                reviewCount: p.reviewCount ?? 0,
                totalSold: p.totalSold ?? 0,
                viewCount: p.viewCount ?? 0,
                likeCount: Math.floor((p.totalSold ?? 50) / 10),
                commentCount: p.reviewCount ?? 0,
                shareCount: Math.floor((p.viewCount ?? 100) / 200),
                wishlistCount: Math.floor((p.totalSold ?? 50) / 8),
            };
        });

        const inserted = await Product.insertMany(products);

        // Update productCount per category
        for (const c of insertedCats) {
            const count = inserted.filter((p) => String(p.category) === String(c._id)).length;
            await Category.updateOne({ _id: c._id }, { $set: { productCount: count } });
        }

        console.log(`\n🛒 Inserted ${inserted.length} products:`);
        inserted.forEach((p) => console.log(`   ✅ ${p.name} — ৳${p.price.toLocaleString()}`));

        await mongoose.disconnect();
        console.log('\n🎉 Done! Seeded 7 categories + 20 products.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed error:', err);
        process.exit(1);
    }
}

seed();
