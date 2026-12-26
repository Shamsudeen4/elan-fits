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

Shoppers open a shoe, choose a size and quantity, and add it to the cart. **Check out on
WhatsApp** opens a chat with `contact.whatsapp` and the whole order already written. The sizes on offer are the `sizes` list
in `lib/site.js`. The cart is kept in the shopper's own browser (`lib/bag.js`).
