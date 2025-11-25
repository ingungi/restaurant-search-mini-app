import { useState } from 'react';
import './App.css';
import RestaurantCard from './components/RestaurantCard';
import SearchBar from './components/SearchBar';
import CuisineFilter from './components/CuisineFilter';

// Mock data
const restaurants = [
  { id: 1, name: "Joe's Pizza", cuisine: "Italian", rating: 4.5, deliveryTime: "25-35 min" },
  { id: 2, name: "Sushi Palace", cuisine: "Japanese", rating: 4.8, deliveryTime: "30-40 min" },
  { id: 3, name: "Burger Haven", cuisine: "American", rating: 4.2, deliveryTime: "20-30 min" },
  { id: 4, name: "Thai Delight", cuisine: "Thai", rating: 4.6, deliveryTime: "35-45 min" },
  { id: 5, name: "Pasta House", cuisine: "Italian", rating: 4.4, deliveryTime: "25-35 min" },
  { id: 6, name: "Taco Fiesta", cuisine: "Mexican", rating: 4.7, deliveryTime: "20-30 min" },
];


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  // console.log('searchTerm:', searchTerm);

  const cuisines = ['All', ...new Set(restaurants.map(r => r.cuisine))];

  const filteredRestaurants = restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || r.cuisine === selectedCuisine;

    return matchesSearch && matchesCuisine;
  });
  return (
    <div className="App" style={{padding: '20px'}}>
      <h1>Restaurant Search</h1>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <CuisineFilter cuisine={selectedCuisine} onFilterChange={setSelectedCuisine} cuisineList={cuisines}/>
      <p style={{ color: '#666', marginBottom: '16px' }}>
        Found {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
      </p>
      
      <div>
        {filteredRestaurants.length > 0 ? (
          filteredRestaurants.map(({ id, name, cuisine, rating, deliveryTime }) => (
          <RestaurantCard 
            key={id}
            name={name}
            cuisine={cuisine}
            rating={rating}
            deliveryTime={deliveryTime}
          />
        ))
        ) : (
           <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#999' 
          }}>
            <p style={{ fontSize: '18px' }}>No restaurants found</p>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;