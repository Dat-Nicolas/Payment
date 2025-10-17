# SePay Payment Demo (React + NestJS)

Demo full-stack tích hợp thanh toán **SePay** theo luồng VietQR + Webhook:

1) Backend tạo **đơn hàng** và trả về **ảnh QR** (VietQR quicklink của SePay) + nội dung chuyển khoản.
2) Khách hàng quét QR và chuyển khoản.
3) SePay sẽ **bắn Webhook** về `/webhooks/sepay` -> backend xác nhận và chuyển `status=PAID` cho order.

## Cách chạy

- **Backend**:
  ```bash
  cd backend-nest
  cp .env.example .env
  # Sửa .env: SEPAY_BANK_NAME, SEPAY_ACCOUNT_NO, (tuỳ chọn) SEPAY_API_KEY
  npm i && npm run start:dev
  ```

- **Frontend**:
  ```bash
  cd frontend-react
  npm i && npm run dev
  ```

- Tạo đơn từ UI, quét QR và thử nghiệm webhook:
  - Vào SePay dashboard tạo Webhook trỏ về: `http://localhost:3000/webhooks/sepay`
  - Chọn kiểu xác thực **API Key** và đặt Header: `Authorization: Apikey <SEPAY_API_KEY>`
  - Dùng **Giả lập giao dịch** để test.

## Tài liệu tham khảo
- Quicklink tạo ảnh QR: qr.sepay.vn — cấu trúc `https://qr.sepay.vn/img?acc=...&bank=...&amount=...&des=...`
- Webhook SePay (payload & response): docs.sepay.vn
- (Tuỳ chọn) VA theo Đơn hàng: docs.sepay.vn

> Đây là bản DEMO tối giản để bạn ráp nhanh. Khi lên production, dùng DB thật + xác thực/tính duy nhất giao dịch + VA theo đơn để chống nhầm số tiền.
