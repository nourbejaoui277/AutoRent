export interface Payment {
  id?: number;
  reservation_id: number;
  amount: number;
  payment_date?: string;
  payment_method: 'cash' | 'credit_card' | 'bank_transfer';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transaction_reference?: string;
}