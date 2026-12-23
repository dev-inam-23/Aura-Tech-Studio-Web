import React from 'react'

const Button = ({text, bgColor,textColor}) => {
  return (
   <>
    <button className={`${bgColor} ${textColor}  py-3 px-8 rounded-full font-semibold duration-200`}>
        <a href="" className=''>{text}</a>
    </button >
     
   </>
  )
}

export default Button