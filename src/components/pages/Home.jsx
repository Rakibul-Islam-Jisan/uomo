import React from 'react'
import Banner from '../layout/Banner'
import CollectionImg from '../layout/CollectionImg'
import ProductSlideOne from '../layout/ProductSlideOne'
import ProductSlideTwo from '../layout/ProductSlideTwo'
import Trend from '../layout/Trend'
import Spring from '../layout/Spring'
import Sport from '../layout/Sport'
import Limited from '../layout/Limited'
import LimitedText from '../layout/LimitedText'

const Home = () => {
  return (
    <>
        <Banner/>
        <CollectionImg/>
        <Trend/>
        <ProductSlideOne/>
        <ProductSlideTwo/>
        <Spring/>
        <Sport/>
        <LimitedText/>
        <Limited/>
    </>
  )
}

export default Home
