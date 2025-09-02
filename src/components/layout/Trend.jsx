import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { Link } from 'react-router-dom'

const Trend = () => {
  return (
    <>
        <div className='py-3'>
      <Container>
        <h2 className='text-[35px] text-center'>OUR TRENDY <span className='font-bold'>PRODUCTS</span></h2>
        <ul className='flex items-center justify-center font-medium py-5 gap-8'>
            <Link><li className='uppercase'>All</li></Link>
            <Link><li className='uppercase'>NewArrivals</li></Link>
            <Link><li className='uppercase'>BestSeller</li></Link>
            <Link><li className='uppercase'>TopRating</li></Link>
        </ul>
      </Container>
    </div>
    </>
  )
}

export default Trend
