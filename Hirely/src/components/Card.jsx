import React from 'react' 
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
        <div className="top">
            <img src={props.logo} alt='Companylogo' />
            <button>Save <Bookmark /></button>
        </div>
        <div className="center">
            <div className="center1">
                <h3>{props.company} <span>{props.time}</span></h3>
                <h2>{props.position}</h2>
            </div>


            <div className='center2'>
                <p>{props.tag1}</p>
                <p>{props.tag2}</p>
            </div>

        </div>
        <div className="bottom">

            <div className='btm1'>
                <h2>{props.salary}</h2>
                <p>{props.location}</p>
            </div>
            <button>Apply Now</button>

        </div>
    </div>
  )
}

export default Card