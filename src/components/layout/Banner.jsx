import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Link } from 'react-router-dom';
const Banner = () => {
    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay : true
  };
  return (
    <>
        <div className='overflow-x-hidden'>
            <Slider {...settings}>
                <Link to="/shop">
                  <div className='w-full h-[800px] bg-[url(/src/assets/banner.png)] bg-cover bg-center bg-no-repeat '>

                </div>
                </Link>
                <Link to="/shop">
                  <div className='w-full h-[800px] bg-[url(/src/assets/banner.png)] bg-cover bg-center bg-no-repeat '>

                </div>
                </Link>
            </Slider>
        </div>
    </>
  )
}

export default Banner
