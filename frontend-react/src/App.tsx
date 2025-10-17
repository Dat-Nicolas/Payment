import { useEffect, useState } from 'react'
import { createOrder, listOrders } from './api'

type Order = {
  id: string
  amount: number
  description: string
  code: string
  status: 'PENDING'|'PAID'|'EXPIRED'|'CANCELLED'
  createdAt: string
  paidAt?: string
}

export default function App() {
  const [amount, setAmount] = useState<number>(1)
  const [description, setDescription] = useState<string>('Thanh toán thử')
  const [lastPayment, setLastPayment] = useState<any | null>(null)
  const [orders, setOrders] = useState<Order[]>([])

  async function submit() {
    try {
      const data = await createOrder(amount, description)
      setLastPayment(data)
      // refresh list
      const list = await listOrders()
      setOrders(list)
    } catch (e) {
      alert('Tạo đơn thất bại: ' + (e as any).message)
    }
  }

  async function refresh() {
    const list = await listOrders()
    setOrders(list)
  }

  useEffect(() => {
    refresh()
    const t = setInterval(refresh, 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ margin: '2rem auto', maxWidth: 720, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1>SePay Payment Demo (React + NestJS)</h1>
      <p>Tạo đơn và hiển thị QR VietQR để chuyển khoản. Khi SePay bắn webhook về backend, đơn sẽ tự chuyển sang <b>PAID</b>.</p>

      <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 1fr auto', alignItems: 'end', marginTop: 16 }}>
        <label>
          Số tiền (VND)
          <input type="number" value={amount} onChange={e => setAmount(parseInt(e.target.value || '0', 10))} style={{ width: '100%', padding: 8 }} />
        </label>
        <label>
          Mô tả
          <input value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </label>
        <button onClick={submit} style={{ padding: '10px 16px' }}>Tạo đơn</button>
      </div>

      {lastPayment && (
        <div style={{ marginTop: 24, padding: 16, border: '1px solid #e5e7eb', borderRadius: 12 }}>
          <h3>Thông tin thanh toán</h3>
          <p><b>Ngân hàng:</b> {lastPayment.payment.bankName}</p>
          <p><b>Số tài khoản:</b> {lastPayment.payment.accountNo}</p>
          <p><b>Nội dung chuyển khoản:</b> <code>{lastPayment.payment.transferContent}</code></p>
          <img src={lastPayment.payment.qrImageUrl} alt="VietQR" style={{ width: 240, height: 240, objectFit: 'contain', borderRadius: 8, border: '1px solid #ddd' }} />
        </div>
      )}

      <h3 style={{ marginTop: 32 }}>Đơn gần đây</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>ID</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Tiền</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Mã</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Trạng thái</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Thời gian</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                <code>{o.id.slice(0,8)}…</code>
              </td>
              <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>{o.amount.toLocaleString()}₫</td>
              <td style={{ borderBottom: '1px solid #eee', padding: 8 }}><code>{o.code}</code></td>
              <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                <span style={{ padding: '2px 8px', borderRadius: 999, background: o.status === 'PAID' ? '#dcfce7' : '#fee2e2', border: '1px solid #e5e7eb' }}>
                  {o.status}
                </span>
              </td>
              <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>{new Date(o.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
