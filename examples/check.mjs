import { verifyPayment } from 'tron-tx-verdict'

const usdt = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t'
const payment = await verifyPayment({
  nodes: ['https://tron-rpc.publicnode.com'],
  txid: '7add1c2ae7a1fd7f8c42bcbde096f73bec685da4f87db4238e71b29f1414580d',
  token: usdt,
  to: 'TBkeDcexBphUUSU6y4DnZsY4MpdeKJnTJN',
  amount: '20000000000', // in millionths
})
console.log(payment.ok, payment.reason) // true ok
