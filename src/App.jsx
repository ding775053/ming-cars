import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import { ErrorState, LoadingState } from './components/States'
import { useCars } from './hooks/useCars'
import CarsPage from './pages/CarsPage'
import CarDetailPage from './pages/CarDetailPage'
import HomePage from './pages/HomePage'

export default function App() {
  const { cars, loading, error } = useCars()
  return <BrowserRouter><Header />{loading ? <LoadingState /> : error ? <ErrorState message={error} /> : <Routes><Route path="/" element={<HomePage cars={cars} />} /><Route path="/cars" element={<CarsPage cars={cars} />} /><Route path="/cars/:id" element={<CarDetailPage cars={cars} />} /><Route path="*" element={<CarDetailPage cars={[]} />} /></Routes>}</BrowserRouter>
}
