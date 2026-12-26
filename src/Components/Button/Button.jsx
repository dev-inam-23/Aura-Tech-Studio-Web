import React from 'react'

const Button = ({text, bgColor,textColor}) => {
  return (
   <>
    <button className={`${bgColor} ${textColor} hover:bg-white hover:text-[#534BC3] md:m-2   py-3 md:px-8 px-5 rounded-full font-semibold duration-200`}>
        <a href="" className=''>{text}</a>
    </button >

     
   </>
  )
}

export default Button