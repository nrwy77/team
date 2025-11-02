import React, { useRef } from 'react'
import "../Style/header.css"
import logo from '../Image/logo.svg'
import burger from '../Image/burger (2).svg'
import close from '../Image/close.svg'
import modal_img from '../Image/header3.svg'
import { NavLink } from 'react-router-dom'
function Header() {

    let modal = useRef()
    function openModal() {
        modal.current.classList.add("show")
    }
    let closModal = useRef()
    function closeModal() {
        modal.current.classList.remove("show")
    }

    return (
        <header className='header'>
            
            <div className="container">

                <div className="header_wrapper">
                    <div ref={modal} className="modal">

                        <ul ref={closModal} className='modal_list'>
                            <div onClick={closeModal} className="close_btn">
                                <img src={close} alt="" />
                            </div>
                            <li>
                                <NavLink to="/">home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">about</NavLink>
                            </li>
                            <div className="header_btnn">
                                <NavLink to="/contact"><button>contact us</button></NavLink>
                            </div>
                            <div className="modal_img">
                                <img src={modal_img} alt="" />
                            </div>
                        </ul>

                    </div>
                    <div className="header_img">
                        <NavLink to="/"> <img src={logo} alt="" /></NavLink>
                        <div className="header_content">
                            <ul>
                                <li>
                                    <NavLink to="/">home</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/about">about</NavLink>
                                </li>
                            </ul>
                            <div onClick={openModal} className="burger">
                                <img src={burger} alt="" />
                            </div>
                        </div>
                    </div>

                    <div className="header_btn">
                        <NavLink to="/contact"><button>contact us</button></NavLink>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
