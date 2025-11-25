import React from 'react'

function SearchBar({searchTerm = "", onSearchChange}) {
  return (
    <input 
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder='Type your fav restaurant here...'
        style={{
            padding: '10px',
            width: '100%',
            maxWidth: '300px',
            marginBottom: '20px',
            borderRadius: '8px',
            border: '1px solid #ccc'
        }}
    />
  )
}

export default SearchBar