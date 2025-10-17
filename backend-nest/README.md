# SePay Payment Demo — Backend (NestJS)

A minimal NestJS server that:
- Creates demo orders and returns a **VietQR image URL** (via SePay QR quicklink) for bank transfer.
- Receives **SePay Webhook** and marks orders as PAID when amount + content match.

## Quick start

```bash
cd backend-nest
cp .env.example .env
# edit .env with your bank account/bank name and optional SePay API key
npm i
npm run start:dev
```

### Endpoints

- `POST /orders` — body: `{ "amount": 150000, "description": "Test order" }`
  - Returns `{ order, payment: { qrImageUrl, bankName, accountNo, transferContent } }`
- `POST /webhooks/sepay` — SePay will POST here (configure on SePay dashboard)

### Notes

- Webhook success response must be `{ "success": true }` with **HTTP 200/201** (per SePay docs).
- We match orders by **amount** and **transfer content** (order code). Update matching logic to fit your flow or use **VA theo Đơn hàng**.
