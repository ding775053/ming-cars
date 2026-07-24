import { Link } from 'react-router-dom'
import CarCard from '../components/CarCard'
import Footer from '../components/Footer'
import { fallbackCarImage, handleImageError } from '../utils/image'

export default function HomePage({ cars }) {
  const featured = cars.filter((car) => car.featured).slice(0, 4)
  return <><main><section className="hero"><div className="container hero-content"><span className="section-kicker">MING CARS / PRE-OWNED VEHICLES</span><h1>找到適合你的<br /><em>下一台車</em></h1><p>嚴選車況、透明資訊，讓每一次換車都更安心。<br />在小銘車庫，找到真正適合你的移動方式。</p><Link className="primary-button" to="/cars">立即看車 <span>↗</span></Link></div><div className="hero-art"><div className="hero-circle" /><img src={featured[0]?.coverImage || fallbackCarImage} alt="精選車輛展示" onError={handleImageError} /></div></section>
    <section className="section container"><div className="section-heading"><div><span className="section-kicker">HANDPICKED FOR YOU</span><h2>本週精選車輛</h2></div><Link className="text-link" to="/cars">查看全部車輛 →</Link></div><div className="car-grid">{featured.map((car) => <CarCard key={car.id} car={car} />)}</div></section>
    <section className="section container inventory-home"><div className="section-heading"><div><span className="section-kicker">OUR INVENTORY</span><h2>車庫裡的全部車輛</h2></div><span className="result-count">共 {cars.length} 台</span></div><div className="car-grid">{cars.map((car) => <CarCard key={car.id} car={car} />)}</div></section>
    <section className="trust-section"><div className="container trust-grid"><div><span className="section-kicker">WHY MING CARS</span><h2>買車，是一件<br /><em>值得好好選擇的事。</em></h2></div><div className="trust-item"><b>01</b><h3>車況透明</h3><p>提供完整車輛資訊，讓你在賞車前先掌握重點。</p></div><div className="trust-item"><b>02</b><h3>專業陪伴</h3><p>用容易理解的方式說明，不給你不必要的壓力。</p></div></div></section>
  </main><Footer /></>
}
