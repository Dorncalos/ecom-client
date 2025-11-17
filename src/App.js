import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap"
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'
import HomePage from "./pages/home/Home"
import Cart from "./pages/cart/Cart"
import MyAccount from "./pages/myAccount/MyAccount"
import Orders from "./pages/orders/Orders"
import Messages from "./pages/messages/Messages"
import Navbar from "./components/navbar/Navbar"
import ProductModal from "./modals/productModal/ProductModal"
import OrderItemModal from "./modals/orderItemModal/OrderItemModal"
import Payment from "./components/payment/Payment"
import Checkout from "./components/checkout/Checkout"

function App(){

  return(
    <Router>
      
      <div className="App">
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/account" element={<MyAccount/>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/messages" element={<Messages/>} />
        <Route path="/product/:id" element={<ProductModal/>} />
        <Route path="/order" element={<OrderItemModal/>} />    
        <Route path="/checkout" element={<Checkout/>} />    
        <Route path="/payment" element={<Payment/>} />    
      </Routes>

    </Router>
  )
}


const Home = () => {

 
  
    return (
      <div className="App">
        
        <HomePage />
      
      </div>
    );
  }

export default App;
