import { Link } from 'react-router-dom'
import './OrderItem.scss'
import headphone from '../../images/download (9).jpg'

const OrderItem = () => {


  return (
    <div className="order-item"> 
        <div className="order-status">Order completed</div>
        <div className="order-details">
            <div className="order-id">Id: #240982251501021956</div>
            <div className="order-date">Date: 04/09/2025</div>
            <div className="order-price">Total: Ksh21,456.31</div>
        </div>
        <div className="product-details">
            <div className="photo">
            <img src={headphone} alt="" />
            </div>
            <div className="description">
            <p><strong>2024 Photochromic Glasses New Design High Quality Wholesale Optical Frames Anti Blue Light Glasses Computer glasses unisex</strong></p>
            <p className="delivery-date">Delivery between <strong>04 Sep</strong> and <strong>11 Sep</strong></p>
            </div>
            <Link to="/order" className="order-link">Order details</Link>
        </div>
    </div>
  )
}

export default OrderItem
