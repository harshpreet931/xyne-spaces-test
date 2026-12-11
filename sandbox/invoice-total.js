export function invoiceTotal(lines, taxRate) {
  let subtotal = 0
  for (const line of lines) {
    subtotal += line.price * line.qty
  }
  const tax = subtotal * taxRate
  return (subtotal + tax).toFixed(2)
}
