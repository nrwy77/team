import React from 'react'
import "../Style/help.css"
import rasm1 from '../Image/header3.svg'
function Help() {
    return (
        <section className='help'>
            <div className="container">
                   <img src={rasm1} alt="" />
                <div className="help_wrapper">
                    <div className="help_content">
                        <h2>About</h2>
                    </div>
                    <div className="help_content2">
                        <p> <div className="chiziq"></div> We help companies build dynamic teams made up of top global talent. Using our network of passionate professionals we drive innovation and deliver incredible outcomes. Talented, diverse teams shape the best products and experiences. We’ll bring those teams to you.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Help
