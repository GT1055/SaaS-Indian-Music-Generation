import React from 'react'
import cardImage from "../../assets/images/home/image-card.png"
const ImageCard = () => {
  return (
    <div className='w-[166px] bg-[#FFF] rounded-[15px] p-[10px]'>
    <div className='relative'>
        <img src={cardImage} alt="" className='w-[204px]'/>
        <div className="absolute -top-[9px] py-2    flex items-center gap-2 w-fit">
        
        <span className='text-[12px]'>Metal</span>
    </div>
   
    </div>
    
</div>
  )
}

export default ImageCard