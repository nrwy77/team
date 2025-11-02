import React from 'react'
import "../Style/meet.css"

import rasm1 from '../Image/meet1.svg'
import rasm2 from '../Image/meet2.svg'
import rasm3 from '../Image/meet3.svg'
import rasm4 from '../Image/meet4.svg'
import rasm5 from '../Image/meet5.svg'
import plus from '../Image/plus.svg'
import twit from '../Image/twit.svg'
import link from '../Image/linkedn.svg'
import dumoloq from '../Image/dumoloq.svg'
import rasm6 from '../Image/meet6.svg'
import rasm7 from '../Image/meet7.svg'
function Meet() {
  return (
    <section className='meet'>
      <div className="container">
        <div className="meeet">
            <img src={rasm6} alt="" />
            </div>
            <div className="meettt">
            <img src={rasm7} alt="" />
            </div>
        <h2>Meet the directors</h2>
        <div className="meet_wrapper">
            <div className="meet_card">
                <img src={rasm1} alt="" />
                <h3>Nikita Marks</h3>
                <h4>Founder & CEO</h4>
                <img src={plus} alt="" />
            </div>
            <div className="meet_card">
                <img src={rasm2} alt="" />
                <h3>Cristian Duncan</h3>
                <h4>Co-founder & COO</h4>
                <img src={plus} alt="" />
            </div>
            <div className="meet_card">
                <img src={rasm3} alt="" />
                <h3>Cruz Hamer</h3>
                <h4>Co-founder & CTO</h4>
                <img src={plus} alt="" />
            </div>
            <div className="meet_card">
                <img src={rasm4} alt="" />
                <h3>Drake Heaton</h3>
                <h4>Business Development Lead</h4>
                <img src={plus} alt="" />
            </div>
            <div className="meet_card">
                <img src={rasm5} alt="" />
                <h3>Griffin Wise</h3>
                <h4>Lead Marketing</h4>
                <img src={plus} alt="" />
            </div>
            <div className="meet_card2">
               <h5>Aden Allan</h5>
                <p>“Empowered teams create truly amazing products. Set the north star and let them follow it.”</p>
                <div className="icon">
                <img src={twit} alt="" />
                <img src={link} alt="" />
                </div>
                <div className="x">
                <img src={dumoloq} alt="" />
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Meet
