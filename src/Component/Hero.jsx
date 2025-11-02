import React from 'react'
import "../Style/hero.css"
import hero1 from '../Image/hero1.svg'
import hero2 from '../Image/hero2.svg'
function Hero() {
  return (
    <section className='hero'>
        <div className="img1">
        <img src={hero1} alt="" />
        </div>
        <div className="img2">
        <img src={hero2} alt="" />
        </div>
    <div className="container">
        <div className="hero_wrapper">
            <div className="hero_content">
                <h1>Find the best <span>talent</span></h1>
            </div>
            <div className="hero_content2">
                <div className='div'></div>
                <p>Finding the right people and building high performing teams can be hard. Most companies aren’t tapping into the abundance of global talent. We’re about to change that.</p>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
