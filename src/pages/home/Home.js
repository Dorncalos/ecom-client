import './Home.scss'
import Product from '../../components/product/Product'
import SearchBox from '../../components/searchBox/SearchBox'
import Login from '../../modals/login/Login'
import Logout from '../../modals/logout/Logout'
import Signin from '../../modals/signin/Signin'
import { useGlobalContext } from '../../context'
const Home = () => {

  

  return (
    <div className="home">
      <div className="header">
        <div className="header-links">
            <div className="left"> 
                <a href="#">Categories</a >
                <a href="#">Featured Selections</a >
                <a href="#">Order Protection</a >
            </div>
            <div className="right">
                <a href="#">Buyer Central</a>
                <a href="#">Help Center</a>
                <a href="#">Become a Supplier</a> 
            </div>
        </div>
        <div className="search-box">
            <form role="search">
                <input 
                    type="search" 
                    placeholder="What are you looking for?" 
                    aria-label="Search"
                />
                <button type="submit">Search</button>
            </form>
        </div>
        <div className="header-components">
            <a href="#">All</a>
            <a href="#">T-Shirts</a>
            <a href="#">Shoes</a>
            <a href="#">Accesories</a>
            <a href="#">Bags</a>
            <a href="#">Dresses</a>
            <a href="#">Electronics</a>
        </div>
      </div> 

      <div className="sort">sort</div>

 
      <div className="products">
          <Product />
      </div>
    </div>
  )
}

export default Home

/* <Login />
        <Logout />
        <Signin />
        <Product /> */
