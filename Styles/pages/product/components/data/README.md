# Marvorel Store (Marvorel International Limited)

Marvorel Store - online gadget & electronics store for Aba, Nigeria.

## Quick start

1. Install dependencies
   ```bash
   npm install
   ```
2. Run development server
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Deployment
- Build: `npm run build`
- Start: `npm run start`
- Recommend hosting: Vercel or Netlify (Vercel has native Next.js support).

## Payment integration notes
- This scaffold contains placeholders only. For Nigerian payments integrate Paystack or Monnify:
  - Add serverless endpoints to create transactions and verify payments.
  - Store keys in environment variables: PAYSTACK_SECRET, MONNIFY_API_KEY, etc.
  - For card/USSD support use provider SDK docs (Paystack/Monnify).
- Ensure webhooks/verification endpoints are secured and orders are created only after payment verification.

## WhatsApp
- Replace the placeholder phone number in `components/WhatsAppButton.js` with your business phone (in international format, e.g. 2348030848929).

## Next steps
- Add an order backend (serverless or REST) to store orders and send email confirmations.
- Integrate Paystack/Monnify and add environment variable handling.
- Replace placeholder images with real product photos.
- Add SEO meta tags and structured data for products.
- Add cart persistence and checkout workflow.

© Marvorel Store – A subsidiary of Marvorel International Limited