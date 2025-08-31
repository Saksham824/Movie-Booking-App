import React from 'react'
import BlurCircle from '../../components/BlurCircle';

const Title = ({text1,text2}) => {
  return (
    <>
    {/* <BlurCircle top='-50px' left='0'/>
    <BlurCircle top='-50px' right='0'/> */}
    <h1 className='text-2xl relative font-semibold bottom-5'>
      <span className='text-white'>{text1} </span><span className='underline text-[#f84565]'>
        {text2}
      </span>
    </h1>
    </>
  )
}

export default Title
