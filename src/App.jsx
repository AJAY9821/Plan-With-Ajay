import { useState } from 'react'
import Tours from './component/Tours';

import './App.css'
import data from './data';

function App() {
   const [tours, setTours] = useState(data );

   function removeCard(id){
    const newTour = tours.filter((tour) => tour.id !== id)
    setTours(newTour)
   }
  if(tours.length === 0){
    return(
      <div className='refresh'>
        <p>No tour left</p>

        <button className='reset' onClick={()=> setTours(data)} >Refresh</button>
        
      </div>
    )
  }

  return (
    <div className="App">
     <Tours tours ={tours} removeCard ={removeCard}></Tours>
    </div>
   
  
  )
}

export default App
