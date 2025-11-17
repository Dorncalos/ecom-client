 import './CartItem.scss'
 import sneaker from '../../images/images (2).jpg'
 import {MdOutlineDelete} from 'react-icons/md'
 import {FaPlus, FaMinus} from 'react-icons/fa'
 import {Link} from 'react-router-dom'
 import {useGlobalContext} from '../../context'
 
 const CartItem = () => {

    const {cartProducts, removeFromCart} = useGlobalContext()

   return (
     <div className="cart-item">
        <div className="items">
            <h3><strong>Shopping cart</strong></h3> 
            <div className="cart-list">Select all variations ({cartProducts.length})</div>
            {cartProducts.map((item) => (
                <div className="item" key={item.id}>
                    <div className="details">
                        <label className="check">
                            <input type="checkbox" />
                        </label> 
                        <div className="photo">
                            <img src={item.image} alt="#" />
                        </div>
                        <div className="description">
                            <p>{item.title}</p>
                            <div className="delivery">Delivery by 20 Oct</div>
                        </div>
                        <div className="delete">
                            <button>
                                <MdOutlineDelete className="icon" onClick={() => removeFromCart(item.id)}/>
                            </button>
                        </div>
                    </div>
                    <div className="variations">
                        
                            <div className="variation" >
                                <label className="check">
                                    <input type="checkbox" />
                                </label>
                                <div className="photo">
                                    <img src={item.image} alt="#" />
                                </div>
                                <div className="description">
                                    <div className="name">black</div>
                                    <div className="price">Ksh{item.price}</div>
                                </div>
                                <div className="adder">
                                    <div><FaMinus className="icon"/></div>
                                    <div><FaPlus className="icon"/></div>
                                </div>
                                <div className="total-cost">Ksh1,539.13</div>
                                
                            </div> 
                            <div className="variation" >
                                <label className="check">
                                    <input type="checkbox" />
                                </label>
                                <div className="photo">
                                    <img src={item.image} alt="#" />
                                </div>
                                <div className="description">
                                    <div className="name">black</div>
                                    <div className="price">Ksh{item.price}</div>
                                </div>
                                <div className="adder">
                                    <div><FaMinus className="icon"/></div>
                                    <div><FaPlus className="icon"/></div>
                                </div>
                                <div className="total-cost">Ksh1,539.13</div>
                                
                            </div> 
                      
                    </div>
                </div>
            ))}
        </div>
        <div className="checkout">
            <h3><strong>Order summary</strong></h3>
            <div className="sub-total">
               <span>Sub total </span><span className="price">Ksh6,570.90</span>
            </div>
            <div className="shipping-fee">
                <span>Shipping fee </span><span className="fee">Ksh210.35</span>
            </div>
            <div className="grand-total">
                <span>Total</span><span className="price">Ksh6,790.13</span>
            </div>
            <div className="delivery-address">
                <h6>Delivery address</h6>
                <div className="address">
                    <p>Jaramogi Oginga Odinga University, Bondo-Usenge road, Bondo, Kenya</p>
                    <button>change</button>
                </div>
                <div className="delivery-date">
                    Delivery between <span>12 Oct</span> and <span>16 Oct</span>
                </div>
            </div>
            <div className="button-con">
                <Link to="/checkout" className="payment">Check out</Link>
            </div>
            <div className="protection">
                <h6>You're protected on Orado.com</h6>
                <div className="payment">Secure payment</div>
                <div className="refund">Refund and returns</div>
            </div>
        </div> 
     </div> 
   )
 }
 
 export default CartItem
 