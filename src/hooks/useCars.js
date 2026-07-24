import { useEffect, useState } from 'react'

export function useCars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/data/cars.json')
      .then((response) => {
        if (!response.ok) throw new Error('資料載入失敗')
        return response.json()
      })
      .then(setCars)
      .catch(() => setError('目前無法載入車輛資料，請稍後再試。'))
      .finally(() => setLoading(false))
  }, [])

  return { cars, loading, error }
}
