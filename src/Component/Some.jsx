import React from 'react'
import "../Style/some.css"
import rasm1 from '../Image/verge.svg'
import rasm2 from '../Image/some2.svg'
import rasm3 from '../Image/some3.svg'
import rasm4 from '../Image/some4.svg'
import rasm5 from '../Image/some5.svg'
import rasm6 from '../Image/some6.svg'
import rasm7 from '../Image/tablet1.svg'
import rasm8 from '../Image/tablet2.svg'
function Some() {
  return (
    <section className='some'>
      <div className="container">
      <div className="some_img8">
      <img src={rasm8} alt="" />
      </div>
        <div className="some_img7">
            <img src={rasm7} alt="" />
        </div>
        <div className="some_img6">
            <img src={rasm6} alt="" />
        </div>
        <h2>Some of our clients</h2>
        <div className="some_wrapper">
            <div className="some_img">
            <img src={rasm1} alt="" />
            </div>
            <div className="some_img2">
            <img src={rasm2} alt="" />
            </div>
            <div className="some_img3">
            <img src={rasm3} alt="" />
            </div>
            <div className="some_img4">
            <img src={rasm4} alt="" />
            </div>
           <div className="some_img5">
           <img src={rasm5} alt="" />
           </div>
        </div>
      </div>
    </section>
  )
}

export default Some
