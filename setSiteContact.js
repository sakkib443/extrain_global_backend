/**
 * Update the live siteContent singleton in the DB with Extrain Global contact info.
 * Resets legalPages to [] so the server re-seeds them with rebranded content on next GET.
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const DATABASE_URL = process.env.DATABASE_URL;

const contact = {
    phone: '01711-946614',
    whatsapp: '+880 1711-946614',
    email: 'info.exrainweb@gmail.com',
    address: 'House 25, Road - 11, DIT Project, Marul Badda, Badda, Dhaka, Bangladesh, 1214',
    hours: [
        { day: 'Sunday – Thursday', time: '9:00 AM – 6:00 PM' },
        { day: 'Friday', time: '2:00 PM – 6:00 PM' },
        { day: 'Saturday', time: 'Closed' },
    ],
    tips: [
        'Have your order ID ready for faster support',
        'WhatsApp is the fastest way to reach us',
        'Attach screenshots for product issues',
    ],
    socials: [
        { label: 'Website', url: 'http://extrainweb.com/', color: '#0B4222' },
        { label: 'Facebook', url: '#', color: '#1877F2' },
        { label: 'Instagram', url: '#', color: '#E1306C' },
        { label: 'YouTube', url: '#', color: '#FF0000' },
    ],
    subjects: ['Order Issue', 'Product Inquiry', 'Return / Refund', 'Delivery Problem', 'Payment Issue', 'Other'],
};

const floating = {
    phone: '+880 1711-946614',
    whatsapp: '8801711946614',
    messenger: '',
    showPhone: true,
    showWhatsapp: true,
    showMessenger: false,
};

const seo = {
    title: 'Extrain Global - Premium Online Shopping Experience',
    description: 'Shop the latest products with amazing deals at Extrain Global. Premium quality products at best prices.',
    keywords: 'extrain global, ecommerce, online shopping, best deals, products, shop',
};

async function run() {
    await mongoose.connect(DATABASE_URL);
    const col = mongoose.connection.collection('sitecontents');

    const res = await col.updateOne(
        { _key: 'main' },
        {
            $set: {
                contact,
                floating,
                seo,
                'footer.companyName': 'Extrain Global',
                legalPages: [], // force server to re-seed rebranded legal pages on next GET
            },
            $setOnInsert: { _key: 'main' },
        },
        { upsert: true }
    );
    console.log('✅ siteContent updated:', JSON.stringify({ matched: res.matchedCount, modified: res.modifiedCount, upserted: res.upsertedCount }));

    const doc = await col.findOne({ _key: 'main' });
    console.log('   phone:  ', doc.contact.phone);
    console.log('   whatsapp:', doc.contact.whatsapp);
    console.log('   email:  ', doc.contact.email);
    console.log('   address:', doc.contact.address);
    console.log('   footer: ', doc.footer && doc.footer.companyName);

    await mongoose.disconnect();
    process.exit(0);
}

run().catch((e) => { console.error('❌', e); process.exit(1); });
