import React from 'react'

import GifImage from "../../assets/images/gifimage.gif"
const ImageCard = ({SongFrame, className}) => {
  return (
    <div className={`w-fit  flex flex-col gap-2 items-center relative ${className}`}>
    <div className=''>
            <img src={SongFrame} alt="" className='w-[220px]' />
    </div>
    <div>
        <img src={GifImage} alt="" className='w-[210px]' />
    </div>

    </div>
  )
}

export default ImageCard