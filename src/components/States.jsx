export function LoadingState() { return <div className="state-box"><div className="spinner" />正在整理車輛資料…</div> }
export function ErrorState({ message }) { return <div className="state-box error-state">{message}</div> }
