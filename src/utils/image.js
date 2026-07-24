export const fallbackCarImage = '/images/car-placeholder.svg'

export function handleImageError(event) {
  const image = event.currentTarget
  if (image.src.endsWith(fallbackCarImage)) return
  image.src = fallbackCarImage
}
