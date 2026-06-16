import React from 'react'

const Card = () => {
  return (
    <div className='card'>
        <div className='top'>
          <img src='https://m.media-amazon.com/images/M/MV5BMjMwNTIxODg0OF5BMl5BanBnXkFtZTgwODg2NzM0OTE@._V1_.jpg' alt='profile'/>
        </div>

        <div className='center'>
          <h1>Sarthak</h1>
        <p>nfjsd dfjk fksejf knsf fjskdf nsd fkfs dnksdf</p>
        </div>

        <div className='bottom'>
          <button>like</button>
          <button>dislike</button>
          <button>share</button>
        </div>

    </div>
  )
}

export default Card