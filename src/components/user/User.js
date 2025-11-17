import './User.scss'
const User = () => {
  return (
    <div className="user">
      <div className="personal-details">
        <div className="user-name">Don Carlos</div>
        <div className="join-date">joined 20 Dec 2025</div>
      </div>
      <div className="other-details"> 
        <div className="contact-info">
          <h6>Contact info</h6>
          <div className="user-email">Email: tunezcarl@gmail.com</div>
          <div className="user-phone">Phone: +254 758308172</div>
        </div>
        <div className="address-info">
          <h6>My address</h6>
          <div className="address">address: Jaramogi Oginga Odinga University, Bondo-Usenge road, Bondo, Kenya </div>
        </div>
      </div>
    </div>
  )
}
 
export default User
 