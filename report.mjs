import { readFileSync } from 'node:fs';

export function refundRate(csv) {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  if (header !== 'order_id,refunded') throw new Error('Unexpected header');
  const paid = new Set();
  const refunded = new Set();
  for (const row of rows) {
    const [id, flag, ...extra] = row.split(',');
    if (!id?.trim() || !['yes', 'no'].includes(flag) || extra.length)
      throw new Error('Invalid order row');
    paid.add(id.trim());
    if (flag === 'yes') refunded.add(id.trim());
  }
  const rate = paid.size ? (100 * refunded.size / paid.size).toFixed(1) + '%' : 'N/A';
  return `${refunded.size} / ${paid.size} paid orders refunded (${rate})`;
}

if (import.meta.main) {
  console.log(refundRate(readFileSync(new URL('./orders.csv', import.meta.url), 'utf8')));
}
