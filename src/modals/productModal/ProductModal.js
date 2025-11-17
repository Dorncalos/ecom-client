import './ProductModal.scss'
import SlidePhotos from '../slidePhotos/SlidePhotos'
import {Link, useParams} from 'react-router-dom'
import {FaCartPlus, FaCreditCard} from 'react-icons/fa'
import {MdVerifiedUser} from 'react-icons/md'
import { useGlobalContext } from '../../context'
const ProductModal = () => {

  const {addToCart, products} = useGlobalContext()
  const { id } = useParams()

  const productItem = products.find((item) => item.id===Number(id))

 // console.log(id)
  //console.log(productItem)
  return (  
    <div className="productModal">  
      <div className="product">
        <div className="details"> 
          <div className="description">{productItem.description}</div>
          <div className="sales"><span>{productItem.price}</span><MdVerifiedUser className="icon" /></div>
          <div className="photos">
            <SlidePhotos />
          </div>
        </div>

        <div className="reviews">Reviews</div>
        <div className="attributes">
          <table className="table table-success table-striped-columns">     
            <tbody>
              <tr>
                <td>Place of origin</td>
                <td>Kenya</td>
              </tr>
              <tr>
                <td>Province</td>
                <td>Nyanza</td>
              </tr>
              <tr>
                <td>Logo</td>
                <td>Custom logo available</td>
              </tr>
              <tr>
                <td>Material</td>
                <td>Cotton</td>
              </tr>
              <tr>
                <td>Usage</td>
                <td>Travel</td>
              </tr>
              <tr>
                <td>Packaging</td>
                <td>50x46x34 cm</td>
              </tr>
              <tr>
                <td>Color</td>
                <td>Black</td>
              </tr>
              <tr>
                <td>Style</td>
                <td>Slant</td>
              </tr>
            </tbody>
          </table>
          <table className="table table-success table-striped-columns">     
            <tbody>
              <tr>
                <td>Packaging</td>
                <td>50x46x34 cm</td>
              </tr>
              <tr>
                <td>Color</td>
                <td>Black</td>
              </tr>
              <tr>
                <td>Style</td>
                <td>Slant</td>
              </tr>
              <tr>
                <td>Feature</td>
                <td>Adaptive</td>
              </tr>
              <tr>
                <td>Delivery time</td>
                <td>Doe</td>
              </tr>
            </tbody>
          </table>
        </div>


        <div className="description">
          <table className="table table-success table-striped-columns">
            <tbody>
              <tr>
                <td>item</td>
                <td>Wholesale Customized Logo Large Fashion Round Folding Metal Linen Eyeglasses Case Creative Glasses Case Ready Goods</td>
              </tr>
              <tr>
                <td>Place of origin</td>
                <td>Kenya</td>
              </tr>
              <tr>
                <td>Province</td>
                <td>Nyanza</td>
              </tr>
              <tr>
                <td>Logo</td>
                <td>Custom logo available</td>
              </tr>
              <tr>
                <td>Material</td>
                <td>Cotton</td>
              </tr>
              <tr>
                <td>Usage</td>
                <td>Travel</td>
              </tr>
              <tr>
                <td>Packaging</td>
                <td>50x46x34 cm</td>
              </tr>
              <tr>
                <td>Color</td>
                <td>Black</td>
              </tr>
              <tr>
                <td>Style</td>
                <td>Slant</td>
              </tr>
              <tr>
                <td>Feature</td>
                <td>Adaptive</td>
              </tr>
              <tr>
                <td>Delivery time</td>
                <td>Doe</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>


  

      <div className="checkout">
        <div className="checkout-card">
          <div className="hook">
            <div className="deal">
              <p>Super<br/>September</p>
            </div>
            <p className="duration">
              <strong>16% off</strong> ends on <strong>Sep 30</strong>
            </p>
          </div>
          <div className="product-price">
            <p className="price">Ksh{productItem.price}<span className="discount">300</span></p>
          </div>
          <div className="variations-con">
            <h5><strong>Variations</strong></h5>
            <div>black</div>
            <div className="variations">

                <div className="variation">
                  <img src={productItem.image} alt="#" />
                </div>
                <div className="variation">
                  <img src={productItem.image} alt="#" />
                </div>
                <div className="variation">
                  <img src={productItem.image} alt="#" />
                </div>

            </div>
          </div>
          <div className="shipping">
            <h5><strong>Shipping</strong></h5>
            <div className="delivery">
              <div className="agent"><strong>Aramex</strong></div>
              <div className="fee">Shipping fee: Est. Ksh200 for 1 unit<br />Guaranteed delivery by<strong> 30 Oct</strong></div>
            </div>
          </div>
          <div className="protection">
            <h5><strong>Protection for this product</strong></h5>            
              <div className="delivery">
                <div className="method"><strong>Delivery via </strong><span> Aramex</span></div>
                <div className="note">Expect your order to be delivered before scheduled dates or receive a 10% delay compensation</div>
              </div>
              <div className="payment">
                <div className="method"><strong>Secure payment</strong></div>
                <div className="note">Every payment you make on Orado.com is secured with strict SSL encryption and PCI DSS data protection protocols</div>
              </div>
              <div className="refund">
                <div className="method"><strong>Standard refund policy</strong></div>
                <div className="note">Claim a refund if your order doesn't ship, is missing, or arrives with product issues</div>
              </div>
          </div>
        </div>
        <div className="buttons">
          <Link className="add-cart" onClick={()=>addToCart(id)}> <FaCartPlus className="icon"/> <span>Add to cart</span></Link>
          <Link className="order" to="/cart"> <FaCreditCard className="icon" /> <span>Order now</span></Link>
        </div>
      </div>


    </div>
  )
}




export default ProductModal
