import { Link } from 'react-router-dom'

import './Header.css'

import logo from '../../assets/images/logo.png'
import { NavItem, NavItemDropDown } from '../../components'

const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark">
                <div className="container">
                    <Link to="/" className="navbar-brand">
                        <img src={logo} alt="" />
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainmenu">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="mainmenu">
                        <ul className="navbar-nav ms-auto">
                            <NavItem>
                                <Link to="/" className="nav-link">Home</Link>
                            </NavItem>
                            <NavItem>
                                <Link to="/#" className="nav-link">Browse</Link>
                            </NavItem>
                            <NavItemDropDown>
                                <Link to="/#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Details</Link>
                                <ul className="dropdown-menu">
                                    <li><a href="/#" className="dropdown-item">Fortnite</a></li>
                                    <li><a href="/#" className="dropdown-item">Call of Duty</a></li>
                                </ul>
                            </NavItemDropDown>
                            <NavItem>
                                <Link to="/#" className="nav-link">Streams</Link>
                            </NavItem>
                            <NavItem>
                                <Link to="/profile" className="nav-link">Profile</Link>
                            </NavItem>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header