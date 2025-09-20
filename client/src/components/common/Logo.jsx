import React from 'react'
import spark from "../../assets/sparks.svg"

function Logo() {
  return (
    <div>
        <div className='max-w-3xs flex justify-center items-center gap-1 bg-linear-to-r from-purple-400 to-purple-700 text-white rounded-[24px] py-2 px-4  ext-[14px] '><img src={spark} alt="spark" /> <span className='font-semibold'>Intervue poll</span></div>
    </div>
  )
}

export default Logo