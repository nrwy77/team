import React from 'react'
import "../Style/ask.css"
import banner1 from '../Image/banner1.svg'
import banner2 from '../Image/banner2.svg'
import banner3 from '../Image/banner3.svg'
import ask1 from '../Image/ask1.svg'
import ask2 from '../Image/ask2.svg'
function Ask() {
    return (
        <section className='ask'>
            <div className="ask_img1">
                    <img src={ask1} alt="" />
                </div>
                <div className="ask_img2">
                    <img src={ask2} alt="" />
                </div>
            <div className="container">
                <div className="ask_wrapper">
                    <div className="ask_content">
                        <h2>Contact</h2>
                        <h4>Ask us about</h4>

                        <div className="ask_card">
                            <img src={banner1} alt="" />
                            <p>The quality of our talent network</p>
                        </div>
                        <div className="ask_card">
                            <img src={banner2} alt="" />
                            <p>The quality of our talent network</p>
                        </div>
                        <div className="ask_card">
                            <img src={banner3} alt="" />
                            <p>The quality of our talent network</p>
                        </div>
                    </div>

                    <div className="ask_form">
                        <form>
                            <input type="text" placeholder='Name' />
                            <input type="text" placeholder='Email Address' />
                            <input type="text" placeholder='Company Name' />
                            <input type="text" placeholder='Title' />
                            <input type="text" placeholder='Message' />
                        </form>
                        <button>Submit</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Ask
