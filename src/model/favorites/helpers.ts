import type { TicketProps } from '../tickets/tickets.ts'

export const isSameFavorite = (a: TicketProps, b: TicketProps) => a === b

export const sumFavorite = (a: number, b: TicketProps) => (a += b.price)
