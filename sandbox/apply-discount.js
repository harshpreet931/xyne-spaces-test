export function applyDiscount(pricePaise, percent) {
  return Math.round(pricePaise * (100 - percent) / 100)
}
