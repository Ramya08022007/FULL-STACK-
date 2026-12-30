 import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Child from './Child.jsx'

function Parent() {
  return (
    <div>
      <h1>Vehicle Information</h1>

      <Child vehicle="Car" brand="Toyota" mileage="20 km/l" />
      <Child vehicle="Bike" brand="Honda" mileage="45 km/l" />
      <Child vehicle="Scooter" brand="TVS" mileage="50 km/l" />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Parent />
  </StrictMode>
)
