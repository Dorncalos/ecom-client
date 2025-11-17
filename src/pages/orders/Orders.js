import './Orders.scss'
import OrderItem from '../../components/orderItem/OrderItem'

const Orders = () => { 

  return (
    <div className="orders">
      <h6><strong>My orders</strong></h6>
      <div className="orders-con"> 
        <div className="order-items">
          <div className="order-categories">
            <h6>All</h6>
            <h6>Waiting payment</h6>
            <h6>On delivery</h6>
            <h6>Delivered</h6>
            <h6>Cancelled</h6>
          </div>
          <OrderItem /> 
        </div>
      </div>   
    </div> 
  ) 
}

export default Orders
 