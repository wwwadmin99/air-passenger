import type { TicketProps } from '../../model/tickets/tickets.ts'
import { Ticket } from '../../components/ticket/ticket.tsx'
import { useFavorites } from '../../model/favorites/use-favorites.ts'
import airplaneIcon from '../../ui/images/airplane.webp'

import './home.css'

type HomeProps = {
  tickets: TicketProps[]
}

export const Home = ({ tickets }: HomeProps) => {
  const { setFavorite, getFavorite, favorites } = useFavorites()
  const favoritesLength = favorites.length

  return (
    <div className="tickets">
      {tickets.map((ticket: TicketProps) => (
        <Ticket
          key={ticket.id}
          ticket={ticket}
          onClick={() => setFavorite(ticket)}
          getFavorite={getFavorite}
          favorites={favorites}
        />
      ))}
      <div className="airplane">
        <div>
          <span>{favoritesLength}</span>
        </div>
        <img className="icon__airplane" src={airplaneIcon} />
      </div>
    </div>
  )
}
