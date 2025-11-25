import React from 'react'

function CuisineFilter({cuisine, onFilterChange, cuisineList}) {
  return (
    <select
        value={cuisine}
        onChange={((e) => onFilterChange(e.target.value))}
        style={{
        padding: '10px',
        marginLeft: '10px',
        marginBottom: '20px',
        borderRadius: '8px',
        border: '1px solid #ccc'
      }}
    >
        {cuisineList.map(c => (
            <option key={c} value={c}>
                {c}
            </option>
        ))}
    </select>
  )
}

export default CuisineFilter