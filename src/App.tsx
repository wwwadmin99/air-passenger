import { Header } from './components/header/header.tsx'
import { Home } from './pages/home/home.tsx'
import { tickets } from './model/tickets/tickets.ts'

import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <div className="content">
        <Home tickets={tickets} />
      </div>
    </div>
  )
}

export default App
