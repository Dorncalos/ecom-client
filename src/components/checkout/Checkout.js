import { Link } from 'react-router-dom'
import './Checkout.scss'

const Checkout = () => {
  return (
    <div className="checkout">
      <div className="payment-ref">
        <div className="payment-id">
            <label>PYMENT REF</label>
            <div>YRBKRMK</div>
        </div>
        <div className="bill">
            <label>TOTAL BILL</label>
            <div>KES 23,154.96</div>
        </div>
      </div>
      <div className="payment-mode">
        Mpesa
      </div>
      <div className="buttons">
        <button className="close">Close</button>
        <Link to="/payment" className="next">Continue</Link>
      </div>
    </div>
  )
}

export default Checkout
