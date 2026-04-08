import React, { use, useState } from 'react'

function Card({id,image,info,price,name,removeCard}) {
    const[readmore, setreadmore] = useState(false)

    const description =  readmore ? info :`${info.substring(0,200)}....`

    function readmorerhandler(){
        setreadmore(!readmore)
    }
  return ( 
    <div>
        <img src= {image} className='img'/>

        <div className='tour-info'>
            <div className='tour-detail'>
                <h4 className='tour-price'>{price}</h4>
                 <h4 className='tour-name'>{name}</h4>
            </div>

            <div className='tour-description'>
                {description}
                <span className = "readmore" onClick={readmorerhandler}>
                  {readmore ? 'showless':'readmore'}
                </span>
            </div>
        </div>

        <div>
            <button className='Not Interested' onClick={() =>removeCard(id)}> Not Interested </button>
        </div>
    </div>

  )
}

export default Card