import './MyAccount.scss'
import User from '../../components/user/User'
import {Link} from 'react-router-dom'
import { useGlobalContext } from '../../context'
import Signin from '../../modals/signin/Signin'
import Login from '../../modals/login/Login'
import {FaRegUserCircle} from 'react-icons/fa'
import {PiListDashesFill} from 'react-icons/pi'
import {BiSolidMessageSquareDetail, BiLogOutCircle} from 'react-icons/bi'
import {IoMdSettings} from 'react-icons/io'
 
const MyAccount = () => {

  const {handleLoginModal, showLoginModal} = useGlobalContext()

  return (
    <div className="my-account">
      <div className="side-bar">
        <div className="icons"> 
          <Link className="tab"><FaRegUserCircle className="icon" />
            <label>My account</label>
          </Link>
          <Link to="/orders" className="tab"><PiListDashesFill className="icon"/>
            <label>Orders</label>
          </Link>
          <Link to="/messages" className="tab"><BiSolidMessageSquareDetail className="icon"/>
            <label>Notifications</label>
          </Link>
          <div className="tab"><IoMdSettings className="icon"/>
            <label>Settings</label>
          </div>
          <div className="tab" onClick={handleLoginModal}><BiLogOutCircle className="icon"/>
            <label>Logout</label>
          </div>
        </div>
      </div>
      <div className="account-tabs">
        <User />
      </div>
      {showLoginModal ? <Login /> : ''}
      
    </div> 
  ) 
}

export default MyAccount
 