/* eslint-disable no-unused-vars */
import React from 'react'
import PinkShadeBox from '../../components/shared/PinkShadeBox'
import Logo from "../../assets/images/logo1.png"
import ImageCard from './ImageCard'
import SongFrame1 from '../../assets/images/songframe1.png'
import SongFrame2 from '../../assets/images/gifimage2.png'
import SongFrame3 from '../../assets/images/gifimage3.png'
import Input from '../../components/shared/input'
import eyeOpen from "../../assets/icons/eye-open.svg";

import Button from '../../components/shared/button'

import { Link } from 'react-router-dom'
import { FaChevronLeft } from "react-icons/fa6";
const VerifyCode = () => {
  return (
    <section className='min-h-screen login'>
      
      <div className=' w-full min-h-screen relative overflow-hidden px-[30px] '>
        <div className="container  ">
          {/* logo  */}
          <div className=''>
            <div className=''>
              <img src={Logo} alt="" className='w-[88px]' />
            </div>
          </div>

            {/* main-section  */}
            <div className='flex items-start justify-between z-50'>
                <div className='w-full max-w-[600px]  mt-16'>
                  <ImageCard SongFrame={SongFrame1} className={"ml-16"} />
                  <ImageCard SongFrame={SongFrame2} className={"ml-auto mr-16 -mt-24"} />
                  <ImageCard SongFrame={SongFrame3} className={"-mt-16 ml-6"} />
                </div>
                <div className='w-[400px]  '>
                  <div className='w-full max-w-[400px]  ml-auto'>
                    {/* top button  */}
                      <div className=' flex items-center justify-center gap-[25px]'>
                        <Link to="/sign-in"> <p className='flex items-center gap-1'> <FaChevronLeft /> Back to login</p></Link>
                       
                      </div>

                  {/* form  */}
                  <div className='mt-[200px]'>
                    <h2>Verify Code</h2>
                    <p className='mt-4'>An authentication code has been sent to your email.</p>
                  </div>
                  <form  className='mt-[55px]  flex flex-col gap-[20px]'>
                    
                      <Input id="entercode" name="password"  type='password' placeholder={"Enter Code"}   icon={eyeOpen}/>
                      
                      
                      <p className='medium'>Didn’t receive a code? <span className="text-[#C1018C] font-extrabold ">Resend</span> </p>

                      <Button   className="btn-primary w-full h-[60px] mt-4 "  text="Verify" />
                      
                      
                  </form>
                 
                      
                  </div>
                </div>
            </div>

        </div>
        <PinkShadeBox className={"-z-10 -top-40 -left-40"}/>
        <PinkShadeBox className={"-z-10 -top-40 -right-40"}/>
        <PinkShadeBox className={"-z-10 -bottom-40 right-60"}/>
      </div>
      
      



    </section>
  )
}

export default VerifyCode 