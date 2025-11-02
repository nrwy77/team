import React from 'react'
import "../Style/footertop.css"
import rasm1 from '../Image/Footertop.svg'
function FooterTop() {
  return (
    <section className='footertop'>
      <img src={rasm1} alt="" />
      <div className="container">
        <div className="footertop_wrapper">
            <div className="footertop_card">
                <h2>Ready to get started?</h2>
            </div>
            <button>contact us</button>
        </div>
      </div>
    </section>
  )
}

export default FooterTop
