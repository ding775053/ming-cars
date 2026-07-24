import { useMemo, useState } from 'react'
import CarCard from '../components/CarCard'
import FilterBar from '../components/FilterBar'
import Footer from '../components/Footer'

const initialFilters = { search: '', brand: '', price: '', status: '' }
export default function CarsPage({ cars }) {
  const [filters, setFilters] = useState(initialFilters)
  const brands = [...new Set(cars.map((car) => car.brand))]
  const filteredCars = useMemo(() => {
    const result = cars.filter((car) => {
      const keyword = filters.search.toLowerCase()
      const matchesSearch = `${car.brand} ${car.model}`.toLowerCase().includes(keyword)
      const matchesPrice = !filters.price || (filters.price === 'under50' && car.price < 500000) || (filters.price === '50to80' && car.price >= 500000 && car.price <= 800000) || (filters.price === 'over80' && car.price > 800000)
      return matchesSearch && (!filters.brand || car.brand === filters.brand) && matchesPrice && (!filters.status || car.status === filters.status)
    })
    return result
  }, [cars, filters])
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  return <><main className="cars-page"><div className="container page-intro"><span className="section-kicker">OUR INVENTORY</span><h1>全部車輛</h1><p>從城市通勤到家庭出遊，看看目前車庫裡的每一台好車。</p></div><div className="container"><FilterBar filters={filters} brands={brands} onChange={update} onClear={() => setFilters(initialFilters)} count={filteredCars.length} /><div className="car-grid inventory-grid">{filteredCars.map((car) => <CarCard key={car.id} car={car} />)}</div>{filteredCars.length === 0 && <div className="empty-state"><span>⌕</span><h2>找不到符合條件的車輛</h2><p>試著調整搜尋關鍵字或清除篩選條件。</p><button className="secondary-button" onClick={() => setFilters(initialFilters)}>清除條件</button></div>}</div></main><Footer /></>
}
