export type TicketProps = {
  id: number
  price: number
  country: string
  capital: string
  img: string
}

export const tickets: TicketProps[] = [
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
