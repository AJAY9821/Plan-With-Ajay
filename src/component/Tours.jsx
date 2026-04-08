import React from 'react'
import Card from './Card'

function Tours({tours,removeCard}) {
  return (
    <div className='container'>
       <div>
        <h1 className='title'>Plan With Ajay</h1>
       </div>
       
       <div className='tours'>
        {
            tours.map((tour) => {
                return <Card {...tour} removeCard ={removeCard}></Card>
            })
        }
     

       </div>


    </div>

  )
}

export default Tours