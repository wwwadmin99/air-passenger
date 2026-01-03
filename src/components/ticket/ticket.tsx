import { Card } from '../card/card.tsx'
import { Button } from '../../ui/button/button.tsx'
import likeIcon from '../../ui/images/like.svg'

import './tickets.css'
import type { TicketProps } from '../../model/tickets/tickets.ts'
import { useMemo } from 'react'
import { classNames } from '../../lib/class-names.ts'

type Ticket = {
  ticket: TicketProps
  onClick: () => void
  favorites: TicketProps[]
  getFavorite: (id: number) => TicketProps | null
}

export const Ticket = ({ ticket, onClick, favorites, getFavorite }: Ticket) => {
  const isFavorite = useMemo(() => !!getFavorite(ticket.id), [favorites])

  const cnFavorite: string = classNames(isFavorite ? 'active' : 'none')

  return (
    <div className="ticket" onClick={onClick}>
      <Card key={ticket.id}>
        <div className="ticket">
          <div className="country">
            <div>
              <img className="flag__icon" src={ticket.img} />
            </div>
            <div className="country__capital">
              <span>{ticket.country}</span>
              <span>{ticket.capital}</span>
            </div>
          </div>

          <div className="ticket__summ__favorite">
            <div>
              <span>от {ticket.price} рубль</span>
            </div>
            <div className={`favorite `}>
              <Button cn={cnFavorite}>
                <img src={likeIcon} />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
