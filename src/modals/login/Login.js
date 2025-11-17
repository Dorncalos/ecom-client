import { useGlobalContext } from "../../context"
import "./Login.scss"
import {RiCloseLargeFill} from 'react-icons/ri'

const Login = () => {

  const {handleLoginModal} = useGlobalContext()

  return (
    <div className="login">
      <div className="inputs">
        <div className="user-input">
          <label>Email</label>
          <input type="email"/>
        </div>
        <div className="user-input">
          <label>Password</label>
          <input type="text"/>
        </div>
        <div className="login-button">
          <button>Log In</button>
        </div>
      </div>

      <button className="close-button" onClick={handleLoginModal}><RiCloseLargeFill /></button>
    </div> 
  )
}

export default Login
