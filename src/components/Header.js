import { LOGO_URL } from '../utils/constants'
import { useState,useEffect } from 'react'
import {Link} from 'react-router';
import useOnlineStatus from '../utils/useOnlineStatus.js';
const Header = () => {
  const [btnName, setBtnName] = useState('Login')
  const onlineStatus = useOnlineStatus();
  console.log('Header rendered')
  useEffect(()=>{
console.log('Header useEffect called')
  },[])
  return (
    <div className='header'>
      <div className='logo-container'>
        <img src={LOGO_URL} alt='Logo' />
      </div>
      <div className='nav-items'>
        <ul>
          <li>Online Status: {onlineStatus ? '👍' : '🌹'}</li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to='/contact'>Contact Us</Link></li>
          <li><Link to='/cart'>Cart</Link></li>
          <li><Link to="/grocery">Grocery</Link></li>
          <button
            className='login-btn'
            onClick={() => {
              setBtnName(current => (current === 'Login' ? 'Logout' : 'Login'))
            }}
          >
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  )
}

export default Header
