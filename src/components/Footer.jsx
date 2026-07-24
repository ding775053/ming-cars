import { contactInfo } from '../config/contact'

export default function Footer() {
  return <footer id="contact" className="site-footer">
    <div className="container footer-grid">
      <div><div className="footer-brand">小銘車庫 <span>MING CARS</span></div><p>用專業與誠意，陪你找到值得信賴的下一台車。</p></div>
      <div><h3>聯絡方式</h3><a href={contactInfo.lineUrl}>LINE：{contactInfo.lineId}</a><a href={contactInfo.phoneLink}>電話：{contactInfo.phone}</a></div>
      <div><h3>營業時間</h3><p>週一至週六 09:30–18:30<br />週日採預約賞車</p></div>
    </div>
    <div className="container copyright">© 2024 小銘車庫 Ming Cars. Portfolio demo.</div>
  </footer>
}
