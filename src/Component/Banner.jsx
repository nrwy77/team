import React from 'react'
import "../Style/banner.css"
import banner1 from '../Image/banner1.svg'
import banner2 from '../Image/banner2.svg'
import banner3 from '../Image/banner3.svg'
import banner4 from '../Image/banner4.svg'
function Banner() {
  return (
    <section className='banner'>
        <div className="banner_img4">
            <img src={banner4} alt="" />
        </div>
      <div className="container">
        <div className="banner_wrapper">
            <div className="banner_content">
                
                <h2><div className="chiziq"></div>Build & manage distributed teams like no one else.</h2>
            </div>
            <div className="banner_card">
                <div className="banner_card1">
                <div className="banner_img">
                <img src={banner1} alt="" />
                </div>
                <div className="banner_card3">
                <h4>Experienced Individuals</h4>
                <p>Our network is made up of highly experienced professionals who are passionate about what they do.</p>
                </div>
                </div>
            <div className="banner_card1">
                <div className="banner_img">
                <img src={banner2} alt="" />
                </div>
                <div className="banner_card3">
                <h4>Easy to Implement</h4>
                <p>Our processes have been refined over years of implementation meaning our teams always deliver.</p>
                </div>
            </div>
            <div className="banner_card1">
                <div className="banner_img">
                <img src={banner3} alt="" />
                </div>
                <div className="banner_card3">
                <h4>Enhanced Productivity</h4>
                <p>Our customized platform with in-built analytics helps you manage your distributed teams.</p>
                </div>
            </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
