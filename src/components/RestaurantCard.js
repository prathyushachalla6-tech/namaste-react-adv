import { CDN_URL } from '../utils/constants'
const styleCard = {
  backgroundColor: '#f0f0f0'
}

const RestaurantCard = props => {
  const { resData } = props
  const { name, cuisines, avgRating, costForTwo, sla } = resData
  const { deliveryTime } = sla
  return (
    <div className='res-card' style={styleCard}>
      <img
        className='res-logo'
        src={CDN_URL + resData.cloudinaryImageId}
        alt='res-logo'
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(', ')}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{deliveryTime} minutes</h4>
      <h4>{costForTwo}</h4>
    </div>
  )
}

// Higher Order Component (HOC) - A function that takes a component as an argument and returns a new component

// input - RestaurantCard => RestrauntCardPromoted

export const withPromotedLabel = (RestaurantCard) =>{
  return (props) =>{
return (
  <div className='relative'>
    <label className='absolute top-0 right-0 bg-black text-white m-2 p-2 rounded-lg'>Promoted</label>
    <RestaurantCard {...props} />
  </div>
)
  }
}
export default RestaurantCard
