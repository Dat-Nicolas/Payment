import * as dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  bankName: process.env.SEPAY_BANK_NAME || 'Mbbank',
  accountNo: process.env.SEPAY_ACCOUNT_NO || '0359898460',
  sepayApiKey: process.env.SEPAY_API_KEY || '',
  publicBaseUrl: process.env.PUBLIC_BASE_URL || 'http://localhost:3000',
} as const;
