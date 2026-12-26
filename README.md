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

"Order" buttons open a WhatsApp chat with the number in `contact.whatsapp`. If it is
empty, they lead to the contact page instead.
