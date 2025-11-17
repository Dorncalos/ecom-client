import './TrackPackage.scss'
import {FaCheckCircle, FaCircle} from 'react-icons/fa'

const TrackPackage = () => {

    const trackingSteps = [
        {label: "ORDER PLACED", date: "Monday, 08-09"},
        {label: "PENDING CONFIRMATION", date: "Monday, 08-09"},
        {label: "WAITING TO BE SHIPPED", date: "Monday, 08-09"},
        {label: "PENDING CONFIRMATION", date: "Monday, 08-09"},
        {label: "WAITING TO BE SHIPPED", date: "Monday, 08-09"},
        {label: "SHIPPED", date: "Tuesday, 09-09"},
        {label: "AVAILABLE FOR PICKUP", date: "Thursday, 11-09"}
    ]
  return (
    <div className="track-package">
        <div className="timeline-horizontal">
            {trackingSteps.map((step, index) => (
                <div key={index} className="timeline-step">
                  <FaCircle className="icon" /> 
                  <div className="label">{step.label}</div>
                  <div className="date">{step.date}</div>
                  {index < trackingSteps.length - 1 && < div className="connector" />}
                </div>
                
            ))}
        </div>
      <p className="note">
        Kindly pick up your package at your earliest convenience and remember to bring your ID.
      </p>
    </div>
  )
}

export default TrackPackage
