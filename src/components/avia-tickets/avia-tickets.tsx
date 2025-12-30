import { Card } from '../card/card.tsx'
import { Button } from '../../ui/button/button.tsx'
import likeIcon from '../../ui/images/like.svg'

import './avia-tickets.css'

export const AviaTickets = ({
  tickets,
  setTicket,
}: {
  country: string
  capital: string
  img: string
  price: number
  id: number
}) => {
  return (
    <div className="tickets">
      {tickets.map((ticket) => (
        <Card key={ticket.id}>
          <div className="ticket" onClick={() => setTicket(ticket.id)}>
            <div className="country">
              <div>
                <img className="flag__icon" src={ticket.img} />
              </div>
              <div className="country__capital">
                <span>{ticket.country}</span>
                <span>{ticket.capital}</span>
              </div>
            </div>

            <div className="ticket__summ__fovorite">
              <div>
                <span>от {ticket.price} рубль</span>
              </div>
              <div className="fovorite">
                <Button>
                  <img src={likeIcon} />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
