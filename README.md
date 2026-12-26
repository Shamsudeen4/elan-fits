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

Shoppers add pairs to a bag, enter their sizes and send the whole order as one WhatsApp
message to the number in `contact.whatsapp`. If it is empty, the bag points to the contact
page instead. The bag is kept in the shopper's own browser (`lib/bag.js`); nothing is
stored on a server.
