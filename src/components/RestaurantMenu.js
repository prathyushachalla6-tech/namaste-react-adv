import { useEffect, useState } from 'react'
import Shimmer from './shimmer'
import { GET_RESTAURANT_MENU_URL,GET_RESTAURANTS_URL } from '../utils/constants'
import { useParams } from 'react-router'

const RestaturantMenu = () => {
  const [resInfo, setResInfo] = useState(null)
  const {resId,mn} = useParams();
   console.log('resId',resId,mn)
  useEffect(() => {
    const fetchMenu = async () => {
      const response = await fetch(GET_RESTAURANT_MENU_URL)
     const text = await response.text();

if (!text) {
  console.warn("Empty response received (likely blocked by WAF, status:", response.status, ")");
  return;
}

const data = JSON.parse(text);

setResInfo(data)
console.log('data',data)
    }
    fetchMenu();
  }, [])
  if (resInfo === null) {
    return <Shimmer />
  }
  console.log('resinfo',resInfo)
  return (
    <div className='menu'>
      <h1>{resInfo[0].restaurantName}</h1>
      <h3>{resInfo[0].address}</h3>
      <ul>
        <li>Biryani</li>
        <li>Burgers</li>
        <li>Pizza</li>
        <li>French Fries</li>
        <li>Diet Coke</li>
      </ul>
    </div>
  )
}

export default RestaturantMenu
