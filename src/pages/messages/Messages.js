import './Messages.scss'
import {GoDotFill} from 'react-icons/go'

const Messages = () => {
  return (
    <div className="messages-page">
      <h6>Notifications</h6>
      <div className="messages-type">
        <h6>All</h6>
        <h6>Orders</h6>
        <h6>Account</h6>
        <h6>Security</h6>
      </div>
      <div className="message-con">
        <div className="details">
          <div className="date">3 days ago <GoDotFill className="dot"/></div>
          <div className="heading">Order Successful</div>
        </div>
        <div className="content">
          <p>Your product #1234583661 has been confirmed and we will notify you when it is ready for delivery</p>
          <div className="-status"></div>
        </div>
      </div> 
    </div>
  )
} 

export default Messages 
