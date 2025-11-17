import './OrderItemModal.scss'
import headphone2 from '../../images/download (10).jpg'
import TrackPackage from '../../components/trackPackage/TrackPackage'

const OrderItemModal = () => {
  return (
    <div className="order-modal">
      <div className="order-progress">
        <TrackPackage />
      </div>
      <div className="order-id">Id: 249822998501021956</div>
      <div className="order-date">Order date: 18 Mar 2025</div>
      <div className="product">
        <h6>Product details</h6>
        <div className="product-con">
            <div className="order-product">
                <label>Name</label>
                <div className="main-product">
                    <div className="photo">
                        <img src={headphone2} alt="" />
                    </div>
                    <div className="description">
                        <p>Unisex Anti-blue Blue Light Eyeglass Photochromic Myopia Glasses Frame Glasses Computer Eyeglasses Readers Frame Glasses Women</p>
                    </div>
                </div>
            </div>
            <div className="product-variations">
                <div className="variation-con">
                    <div className="variation-description">
                        <label>Variation</label>
                    </div>
                    <div className="unit-price">
                        <label>Unit Price</label>
                    </div>
                    <div className="variation-quantity">
                        <label>Qty</label>
                    </div>
                    <div className="total-price">
                        <label>Total</label>    
                    </div>
                </div>     
                <div className="variation-con">
                    <div className="variation-description">
                        <div className="variation">
                            <img src={headphone2} alt="" />
                            <div>
                                Color: black
                            </div>
                        </div>
                    </div>
                    <div className="unit-price">
                        <div className="price">
                            <div>
                                Ksh432.15
                            </div>
                        </div>
                    </div>
                    <div className="variation-quantity">
                        <div className="quantity">
                            <div>
                                4
                            </div>
                        </div>
                    </div>
                    <div className="total-price">
                        <div className="total">
                            <div>
                                Ksh1,731.66
                            </div>
                        </div>    
                    </div>
                </div>     
                <div className="variation-con">
                    <div className="variation-description">
                        <div className="variation">
                            <img src={headphone2} alt="" />
                            <div>
                                Color: black
                            </div>
                        </div>
                    </div>
                    <div className="unit-price">
                        <div className="price">
                            <div>
                                Ksh432.15
                            </div>
                        </div>
                    </div>
                    <div className="variation-quantity">
                        <div className="quantity">
                            <div>
                                4
                            </div>
                        </div>
                    </div>
                    <div className="total-price">
                        <div className="total">
                            <div>
                                Ksh1,731.66
                            </div>
                        </div>    
                    </div>
                </div>     
                <div className="variation-con">
                    <div className="variation-description">
                        <div className="variation">
                            <img src={headphone2} alt="" />
                            <div>
                                Color: black
                            </div>
                        </div>
                    </div>
                    <div className="unit-price">
                        <div className="price">
                            <div>
                                Ksh432.15
                            </div>
                        </div>
                    </div>
                    <div className="variation-quantity">
                        <div className="quantity">
                            <div>
                                4
                            </div>
                        </div>
                    </div>
                    <div className="total-price">
                        <div className="total">
                            <div>
                                Ksh1,731.66
                            </div>
                        </div>    
                    </div>
                </div>     
                <div className="variation-con">
                    <div className="variation-description">
                        <div className="variation">
                            <img src={headphone2} alt="" />
                            <div>
                                Color: black
                            </div>
                        </div>
                    </div>
                    <div className="unit-price">
                        <div className="price">
                            <div>
                                Ksh432.15
                            </div>
                        </div>
                    </div>
                    <div className="variation-quantity">
                        <div className="quantity">
                            <div>
                                4
                            </div>
                        </div>
                    </div>
                    <div className="total-price">
                        <div className="total">
                            <div>
                                Ksh1,731.66
                            </div>
                        </div>    
                    </div>
                </div>     
            </div>
        </div>
      </div>
      <div className="delivery">
        <div className="address">
            <h6>Delivery address</h6>
            <p>Jumia TRD Awendo Station Gango Plaza, POST BANK/KWFT Building, on the ground floor, inside the corridor next to the stairs. along Awendo-ulanda Road. Awendo, Migori</p>
            <div className="progress-button">
                <button>Track order</button>
            </div>
        </div>
        <div className="payment">
            <h6>Payment details</h6> 
            <div className="summary">
                <div className="sub-total">Item Subtotal: Ksh14,564.38</div>
                <div className="delivery-fee">Delivery fee: Ksh243.79</div>
                <div className="total">Total: Ksh14,804.26</div>
            </div>
            <div className="option">
                <h6>Payment method</h6> 
                <div className="method">Mobile Money</div>
                <div className="date">Paid on 2025-04-08 09:56:39</div>
                <div className="status">success</div>
            </div>
            <div className="buttons">
                <button className="complete">Complete payment</button>
                <button className="reorder">Buy again</button>
            </div>
        </div>
      </div>  
    </div>
  )
}

export default OrderItemModal
