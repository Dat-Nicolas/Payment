export type OrderStatus = 'PENDING' | 'PAID' | 'EXPIRED' | 'CANCELLED';

export interface Order {
  id: string;
  amount: number;
  description: string;
  code: string;       // A short payment code to detect in transfer content (optional)
  status: OrderStatus;
  createdAt: string;
  paidAt?: string;
  txId?: number;      // SePay transaction id for reconciliation
}
