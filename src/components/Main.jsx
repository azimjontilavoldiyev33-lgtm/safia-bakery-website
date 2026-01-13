import React from 'react'
import {  BsThreeDots } from 'react-icons/bs';



function Main() {
  return (
    <div>
      <video controls src="../video/safia.mp4" type="video/mp4" muted loop className='w-full h-auto'/>
      <div className="p-4 w-full h-[100px] bg-[#C2AC99]">
      <button className="btn btn-ghost btn-circle bg-[grey] w-[50px] h-[50px] border-none ml-60">
      <BsThreeDots className="text-xl" />
</button>
<br />
      <span className='text-black ml-60'>Menu</span>
      </div>
      </div>

  )
}

export default Main