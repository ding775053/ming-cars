import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link className="brand" to="/">
        <span className="brand-mark">MC</span>
        <span><strong>小銘車庫</strong><small>MING CARS</small></span>
      </Link>
      <nav aria-label="主要導覽">
        <NavLink to="/" end>首頁</NavLink>
        <NavLink to="/cars">全部車輛</NavLink>
        <a href="#contact">聯絡我們</a>
      </nav>
      <Link className="nav-cta" to="/cars">開始找車 <span>↗</span></Link>
    </div>
  </header>
}
