import React from 'react'
import './Campus.css'
import gallery_122 from '../../assets/gallery-122.png'
import gallery_22 from '../../assets/gallery-22.png'
import gallery_33 from '../../assets/gallery-33.png'
import gallery_444 from '../../assets/gallery-444.png'
import white_arrow from '../../assets/white-arrow.png'

const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallery_122}alt="" />
        <img src={gallery_22}alt="" />
        <img src={gallery_33}alt="" />
        <img src={gallery_444}alt="" />
      </div>
      <button className='btn dark-btn'>See more here <img src={white_arrow} alt="" /></button>
    </div>
  )
}

export default Campus
