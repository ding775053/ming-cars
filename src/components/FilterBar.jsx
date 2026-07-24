export default function FilterBar({ filters, brands, onChange, onClear, count }) {
  return <section className="filter-panel" aria-label="車輛搜尋與篩選"><div className="filter-head"><div><span className="section-kicker">FIND YOUR CAR</span><h2>找一台適合你的車</h2></div><span className="result-count">找到 {count} 台車</span></div>
    <div className="filter-grid"><label className="search-field"><span>搜尋品牌或車型</span><input value={filters.search} onChange={(e) => onChange('search', e.target.value)} placeholder="例如：Toyota、CX-5" /></label>
      <label><span>品牌</span><select value={filters.brand} onChange={(e) => onChange('brand', e.target.value)}><option value="">全部品牌</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}</select></label>
      <label><span>價格區間</span><select value={filters.price} onChange={(e) => onChange('price', e.target.value)}><option value="">不限價格</option><option value="under50">50 萬以下</option><option value="50to80">50–80 萬</option><option value="over80">80 萬以上</option></select></label>
      <label><span>販售狀態</span><select value={filters.status} onChange={(e) => onChange('status', e.target.value)}><option value="">全部狀態</option><option>在庫中</option><option>預約中</option><option>已售出</option></select></label>
      <button className="clear-button" onClick={onClear}>清除篩選</button>
    </div></section>
}
