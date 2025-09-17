import Image from '../../assets/images/home/creator.png'

const CreatorCard = () => {
  return (
    <div className="w-[222px] h-[117px] bg-[#FFF] rounded-[20px] shadow-sm p-[10px] flex items-center gap-2 ">
        <div>
            <img src={Image} alt="" className='w-[91px]' />
        </div>
        <div>
            <h2 className='text-[18px]'>Animuse</h2>
            <p className='text-[12px] mt-[4px]'>@animuse</p>
            <p className='text-[14px] mt-[6px]'>73 followers</p>
        </div>
    </div>
  )
}

export default CreatorCard