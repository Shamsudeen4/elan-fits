# Elan Fits

Storefront for Elan Fits, handcrafted leather footwear. Built with Next.js and Tailwind CSS.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Change the content

Edit `lib/site.js`. It holds the products and prices, the WhatsApp number and other
contact details, and customer testimonials. Product photos go in `public/products`.

Shoppers choose a size and quantity on a shoe and tap **Order on WhatsApp**, which opens a
chat with `contact.whatsapp` and the message already written. To order several styles
together they use the bag, which sends one message. The sizes on offer are the `sizes` list
in `lib/site.js`. The bag is kept in the shopper's own browser (`lib/bag.js`).
