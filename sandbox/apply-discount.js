export function applyDiscount(price, percent) {
  const discounted = price - price * (percent / 100)
  return Math.round(discounted * 100) / 100
}
