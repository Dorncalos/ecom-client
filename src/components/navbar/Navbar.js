import {Link, NavLink} from 'react-router-dom'
import SearchBox from '../searchBox/SearchBox'
import './Navbar.scss'
import { FaRegUserCircle } from 'react-icons/fa'
import { IoMdCart, IoIosNotifications } from 'react-icons/io'
import { PiListDashesFill } from 'react-icons/pi'

const Navbar = () => {
  return (
    <nav className="navigation-bar">
        <div className="navigation-items">
            <div className="brand"><Link to="/" href="#" className="logo">Capital</Link></div>
            <SearchBox />
            <div className="navigation-list"> 
                <div className="icon-con">
                    <NavLink className="navigation-icon" to="/cart"><IoMdCart className="icon" /></NavLink>
                    <span className="icon-label">Cart</span>
                </div>
                <div className="icon-con"> 
                    <NavLink className="navigation-icon" to="/orders"><PiListDashesFill className="icon"/></NavLink>
                    <span className="icon-label">Orders</span>
                </div>
                <div className="icon-con">
                    <NavLink className="navigation-icon notification-icon" to="/messages"><IoIosNotifications className="icon"/><span className="notification-count">13</span></NavLink>
                    <span className="icon-label">Notifications</span>
                </div>
                <div className="icon-con">
                    <NavLink className="navigation-icon" to="/account"><FaRegUserCircle className="icon"/></NavLink>
                    <span className="icon-label">Account</span>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
