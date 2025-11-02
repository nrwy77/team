import React from 'react'
import "../Style/real.css"
import belgi from '../Image/belgi.svg'
import real1 from '../Image/Real1.svg'
import real2 from '../Image/real2.svg'
import real3 from '../Image/real3.svg'
import real4 from '../Image/real4.svg'
import real5 from '../Image/real5.svg'
function Real() {
  return (
    <section className='real'>
        <div className="real4">
        <img src={real4} alt="" />
        </div>
        <div className="real5">
        <img src={real5} alt="" />
        </div>
      <div className="container">
        <h2>Delivering real results for top companies. Some of our <span>success stories.</span></h2>
        <div className="real_wrapper">
            <div className="real_card">
                <div className="real_img2">
                <img src={belgi} alt="" />
                </div>
                <p> “The team perfectly fit the specialized skill set required. They focused on the most essential features helping us launch the platform eight months faster than planned.”</p>
                <h3>Kady Baker</h3>
                <h5>Product Manager at Bookmark</h5>
                <div className="real_img">
                <img src={real1} alt="" />
                </div>
            </div>
            <div className="real_card">
                <div className="real_img2">
                <img src={belgi} alt="" />
                </div>
                <p> “We needed to automate our entire onboarding process. The team came in and built out the whole journey. Since going live, user retention has gone through the roof!”</p>
                <h3>Aiysha Reese</h3>
                <h5>Founder of Manage</h5>
                <div className="real_img">
                <img src={real2} alt="" />
                </div>
            </div>
            <div className="real_card">
                <div className="real_img2">
                <img src={belgi} alt="" />
                </div>
                <p>“Amazing. Our team helped us build an app that delivered a new experience for hiring a physio. The launch was an instant success with 100k downloads in the first month.”</p>
                <h3>Arthur Clarke</h3>
                <h5>Co-founder of MyPhysio</h5>
                <div className="real_img">
                <img src={real3} alt="" />
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Real
