export function formatPrice(price) {
  return `${(price / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 1 })} 萬`
}

export function formatMileage(mileage) {
  return `${mileage.toLocaleString('zh-TW')} 公里`
}
