import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CustomDrawer from '../shared/Drawer/index.jsx';



export default function Header() {
  const naviagate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const goTo = (path) => {
    setIsMenuOpen(false);
    naviagate(path);
  };

  return (
    <header>
      <nav className='nav-bar'>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <p>For institutions, researchers and clinicians</p>
            </div>
            <div>
              <span>English  </span>
              <span>· My account</span>
              <span>· Help</span>
            </div>
          </div>
        </div>
      </nav>
      <div className="header">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <Link to="/">
              <div className='web-logo'>
                <img src="/assets/img/logo.png" alt="" />
                {/* <h2>XYZ Logo</h2> */}
              </div>
            </Link>
            <div>
              <ul className='list-area d-flex align-items-center justify-content-between'>
                <li><Link to="/journals-and-books">Journal & Books</Link></li>
                <li><a href="#">
                  <img src="/assets/img/nav-q.png" alt="" /></a></li>
                <li><a href="#">

                  <img src="/assets/img/h-back-icon.png" alt="" />
                </a></li>
                <li>
                  <button className='custom-btn transparent-btn' onClick={() => naviagate("/register")}>Register</button>
                </li>
                <li>
                  <button className='custom-btn yellow-btn' onClick={() => naviagate("/login")}>Sign In</button>
                </li>
              </ul>
            </div>

            {/* Hamburger trigger — CSS-only visible below 1024px (see .sd-mobile-nav-toggle) */}
            <button
              type="button"
              className="sd-mobile-nav-toggle"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <CustomDrawer
        title="Menu"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        placement="right"
      >
        <ul className="sd-mobile-drawer-nav">
          <li><Link to="/journals-and-books" onClick={() => setIsMenuOpen(false)}>Journal & Books</Link></li>
        </ul>
        <div className="sd-mobile-drawer-utility">
          <span>English</span>
          <span>My account</span>
          <span>Help</span>
        </div>
        <div className="sd-mobile-drawer-actions">
          <button className="custom-btn transparent-btn w-100" onClick={() => goTo('/register')}>Register</button>
          <button className="custom-btn yellow-btn w-100" onClick={() => goTo('/login')}>Sign In</button>
        </div>
      </CustomDrawer>
    </header>
  );
}
