import './Product.scss'
import { Link} from 'react-router-dom'
import {MdVerifiedUser} from 'react-icons/md'
import { BiSolidCartAdd } from 'react-icons/bi'
import { useGlobalContext } from '../../context'


const Product = () => { 

  const {products, loading, addToCart} = useGlobalContext()

  if(loading){
    return <div>
      <button className="btn btn-primary" type="button" disabled>
        <span className="spinner-grow spinner-grow-sm" aria-hidden="true"></span>
        <span  role="status">Loading...</span>
      </button>
    </div>
  }

  if(products.length<1){
    return <div>
      <h4>Product not found 😂</h4>
    </div>
  }

  return ( 
    <div className="products-con">
      <div className="products">
        {products.map((item) => (
          <Link to={`product/${item.id}`} className="product" key={item.id}>
            <div className="product-photo">
              <img  alt="" src={item.image} />
            </div>
            <p className="description">{item.description}</p>
            <div className="sales">{item.rating.rate} <MdVerifiedUser className="icon" /> </div>
            <div className="price">Ksh.{item.price}<span className="discount">23</span><span className="percent">41% off</span></div>
            <div className="delivery"><span>Est. Delivery by 20 Oct</span><span><BiSolidCartAdd className="add-cart" onClick={() => addToCart(item.id)}/>Add</span></div>
          </Link> 
        ))}
      </div>
    </div>
    
    
  )
} 
 
export default Product
