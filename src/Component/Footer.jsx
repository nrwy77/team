import React from 'react'
import "../Style/footer.css"
import logo from '../Image/logo.svg'
import { NavLink } from 'react-router-dom'
import rasm1 from '../Image/face.svg'
import rasm2 from '../Image/in.svg'
import rasm3 from '../Image/twit.svg'
function Footer() {
  return (
    <footer className='footer'>
      <div className="container">
        <div className="footer_wrapper">
          <div className="footer_card">
            <div>
              <img src={logo} alt="" />

              <ul className='ull'>
                <li>
                  <NavLink to="/">home</NavLink>
                </li>
                <li>
                  <NavLink to="/about">about</NavLink>
                </li>
              </ul>

            </div>
            <div className="footer_content">
              <ul>
                <li>987  Hillcrest Lane</li>
                <li>Irvine, CA</li>
                <li>California 92714</li>
                <li>Call Us : 949-833-7432</li>
              </ul>
            </div>
          </div>


          <div className="footer_img">
            <div className="footer_img2">
              <img src={rasm1} alt="" />
              <img src={rasm2} alt="" />
              <img src={rasm3} alt="" />
            </div>
            <p>Copyright 2020. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
