export function invoiceTotal(lines, taxRate) {
  let subtotalPaise = 0
  for (const line of lines) {
    subtotalPaise += line.pricePaise * line.qty
  }
  const taxPaise = Math.round(subtotalPaise * taxRate)
  return subtotalPaise + taxPaise
}
