import { Link } from 'react-router-dom'
import { handleImageError } from '../utils/image'
import { formatMileage, formatPrice } from '../utils/formatters'

export default function CarCard({ car }) {
  const carName = `${car.year} ${car.brand} ${car.model}`

  return <article className="car-card">
    <Link className="car-card-link" to={`/cars/${car.id}`} aria-label={`查看 ${carName} 詳細資訊`}>
      <div className="card-image-wrap"><img src={car.coverImage} alt={`${car.brand} ${car.model} 車輛展示`} onError={handleImageError} /><span className={`status ${car.status === '已售出' ? 'sold' : ''}`}>{car.status}</span></div>
      <div className="card-body"><div className="eyebrow">{car.brand} · {car.year}</div><h3>{car.model} <span>{car.trim}</span></h3>
        <div className="car-meta"><span>{formatMileage(car.mileage)}</span><span>{car.fuel}</span><span>{car.bodyType}</span></div>
        <div className="card-bottom"><strong>{formatPrice(car.price)}</strong></div>
      </div>
    </Link>
  </article>
}
