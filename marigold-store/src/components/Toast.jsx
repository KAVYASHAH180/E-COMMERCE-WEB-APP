import { useStore } from '../context/Store.jsx'
export default function Toast() {
  const { toast } = useStore()
  return <div className="toast-area" role="status">{toast && <div className="toast">{toast}</div>}</div>
}
