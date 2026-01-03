import './button.css'

type ButtonProps = {
  children: React.ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  cn?: string
}

export const Button = ({ children, onClick, cn }: ButtonProps) => {
  return (
    <button className={`${cn} button`} onClick={onClick}>
      {children}
    </button>
  )
}
