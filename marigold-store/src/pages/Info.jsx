import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'

const topics = {
  shipping: ['Delivery', 'Orders arrive in 3 to 6 working days. Delivery is free on orders of ₹999 or more, and ₹79 below that.'],
  returns: ['Returns', 'Unused items can be returned within 7 days of delivery. Refunds go back to the way you paid.'],
  about: ['About this store', 'Marigold is a web development capstone project. It does not sell anything: there are no real payments or deliveries, and your cart and orders stay in your own browser.'],
}

export default function Info() {
  const { topic } = useParams()
  if (!Object.hasOwn(topics, topic)) return <NotFound />
  const [title, text] = topics[topic]
  return <div className="wrap page narrow"><h1>{title}</h1><p>{text}</p></div>
}
