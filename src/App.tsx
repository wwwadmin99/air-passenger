import { Header } from './components/header/header.tsx'
import './App.css'
import { AviaTickets } from './components/avia-tickets/avia-tickets.tsx'

export type Tickets = {
  id: number
  price: number
  country: string
  capital: string
  img: string
}

const tickets: Tickets[] = [
  {
    id: 1,
    price: 12000,
    country: 'Сша',
    capital: 'Вашингтон',
    img: './united-states-flag.webp',
  },
  {
    id: 2,
    price: 12000,
    country: 'Китай',
    capital: 'Пекин',
    img: './chine-flag.png',
  },
  {
    id: 3,
    price: 12000,
    country: 'Герамания',
    capital: 'Берлин',
    img: './german-flag.png',
  },
]

function App() {
  return (
    <div className="app">
      <Header />
      <div className="content">
        <AviaTickets tickets={tickets} />
      </div>
    </div>
  )
}

export default App
