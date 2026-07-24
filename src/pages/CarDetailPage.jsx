import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { contactInfo } from '../config/contact'
import { formatMileage, formatPrice } from '../utils/formatters'
import { handleImageError } from '../utils/image'
import Footer from '../components/Footer'

export default function CarDetailPage({ cars }) {
  const { id } = useParams(); const car = cars.find((item) => item.id === id); const [activeImage, setActiveImage] = useState(0)
  if (!car) return <><main className="not-found container"><span className="section-kicker">404 / CAR NOT FOUND</span><h1>找不到這台車</h1><p>車輛可能已下架，或網址中的車輛編號不正確。</p><Link className="primary-button" to="/cars">返回車輛列表</Link></main><Footer /></>
  return <><main className="detail-page container"><Link className="back-link" to="/cars">← 返回車輛列表</Link><div className="detail-layout"><section><div className="main-photo"><img src={car.images[activeImage]} alt={`${car.brand} ${car.model} ${car.trim}`} onError={handleImageError} /></div><div className="thumbs">{car.images.map((image, index) => <button className={index === activeImage ? 'active' : ''} key={image} onClick={() => setActiveImage(index)} aria-label={`顯示 ${car.model} 圖片 ${index + 1}`}><img src={image} alt={`${car.model} 圖片 ${index + 1}`} onError={handleImageError} /></button>)}</div></section><section className="detail-info"><div className="eyebrow">{car.brand} · {car.bodyType} · {car.year}</div><h1>{car.model}<span>{car.trim}</span></h1><div className="detail-status"><span className={`status ${car.status === '已售出' ? 'sold' : ''}`}>{car.status}</span><strong>{formatPrice(car.price)}</strong></div><div className="spec-grid">{[['年份', `${car.year} 年`], ['里程', formatMileage(car.mileage)], ['顏色', car.color], ['排氣量', car.engine], ['燃料', car.fuel], ['變速系統', car.transmission], ['驅動方式', car.drivetrain]].map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</div><div className="detail-copy"><h2>車輛特色與配備</h2><ul>{car.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><h2>車況說明</h2><p>{car.description}</p></div><div className="contact-buttons"><a className="line-button" href={contactInfo.lineUrl}>LINE 詢問</a><a className="phone-button" href={contactInfo.phoneLink}>電話聯絡</a></div></section></div></main><Footer /></>
}
