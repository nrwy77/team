import React from 'react'
import "../Style/box.css"
import rasm1 from '../Image/Footertop.svg'
function Box() {
  return (
    <section className='box'>
      <img src={rasm1} alt="" />
      <div className="container">
        <div className="box_wrapper">
            <div className="box_card">
                <h2>Ready to get started?</h2>
            </div>
            <button>contact us</button>
        </div>
      </div>
    </section>
  )
}

export default Box
