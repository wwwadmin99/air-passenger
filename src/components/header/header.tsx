import { H1 } from '../../ui/title/title.tsx'

import './header.css'

export const Header = () => {
  return (
    <header>
      <div className="header">
        <div className="header__title">
          <H1>TECCHO</H1>
        </div>
      </div>
    </header>
  )
}
