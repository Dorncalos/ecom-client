import './Payment.scss'

const Payment = () => {
  return (
    <div className="payment-con">
      <div className="bill">
        <label>TOTAL BILL</label>
        <div>KES 23,154.96</div>
      </div>
      <div className="option-1">
        <div className="phone">
            <label>1. Enter your M-PESA number</label>
            <div>Phone Number</div>
            <input type="number" />
            <button>Continue</button>
        </div>
        <div>
            <label>2. Enter your M-PESA PIN and click OK</label>
        </div>
        <div>
            <label>3. wait for the confirmation SMS from M-PESA <br />After successful reply from M-PESA, click complete button below</label>
        </div>
      </div>
      <div className="option-2">
        <span>Or follow instructions below</span>
        <div>
            <label>1. Go tyo M.PESA menu on your phone</label>
        </div>
        <div>
            <label>2. Select Paybill option</label>
        </div>
        <div>
            <label>3. Enter Business Number <span>222222</span></label>
        </div>
        <div>
            <label>4. Enter Account Number <span>YRBKRMK</span></label>
        </div>
        <div>
            <label>5. Enter the amount <span>23416.98</span></label>
        </div>
        <div>
            <label>6. Enter your MPESA PIN and Send</label>
        </div>
        <div>
            <label>7. You will receive a confirmation SMS from MPESA</label>
        </div>
      </div>
      <div className="buttons">
        <button className="cancel">Cancel</button>
        <button className="complete">Complete</button>
      </div>
    </div>
  )
}

export default Payment
