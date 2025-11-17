import { useGlobalContext } from '../../context'
import './Signin.scss'

const Signin = () => {

  const {handleSigninModal} = useGlobalContext()

  return (
    <div className="signin">
      <h6>Create account</h6>
      <div className="inputs">
        <div className="user-input">
          <label>Name</label>
          <input type="text" placeholder="Your name"/>
        </div>
        <div className="user-input">
          <label>Email</label>
          <input type="email" placeholder="email.gmail.com"/>
        </div>
        <div className="user-input">
          <label>Phone</label>
          <input type="number" placeholder="07XXXXXXXX"/>
        </div>
        <div className="user-input">
          <label>Password</label>
          <input type="text"/>
        </div>
        <div className="user-input">
          <label>Confirm password</label>
          <input type="text"/>
        </div>

        <div className="user-agreement">
          <input type="checkbox"/>
          <label>The details provided above are valid</label>
        </div>

        <div className="user-member">
          <label>Already have account? <span>Login</span></label>
          <button>Sign In</button>
        </div>
      </div>
     
      <button className="close-button" onClick={handleSigninModal}>Close</button>
    </div>
  )
}

export default Signin
