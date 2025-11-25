import React from 'react'

function RestaurantCard({ name, cuisine, rating, deliveryTime }) {
  return (
    <div style={{
        border: '1px solid #ddd',
        padding: '15px',
        marginBottom: '10px',
        borderRadius: '8px'
    }}>
        <h3>{name}</h3>
        <p>{cuisine} • ⭐ {rating}</p>
        <p>Delivery Time: {deliveryTime}</p>
    </div>
  )
}

export default RestaurantCard