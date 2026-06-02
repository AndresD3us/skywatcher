import { BrowserRouter } from 'react-router-dom'
import { WeatherProvider } from './context/WeatherContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <WeatherProvider>
        <AppRoutes />
      </WeatherProvider>
    </BrowserRouter>
  )
}
