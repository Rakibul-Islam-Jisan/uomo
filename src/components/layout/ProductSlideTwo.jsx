import React, { useEffect, useState } from 'react'
import Container from '../Container'
import axios from 'axios'
import Products from '../Products'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import NextArrow from '../NextArrow';
import PrevArrow from '../PrevArrow';
const ProductSlideTwo = () => {
    let [data, setData] = useState([])

    useEffect(() => {
            async function alldatas() {
            let pdata = await axios.get("https://dummyjson.com/products")
            

            setData(pdata.data.products)
        }
        alldatas()
    }, [])


     var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />
    };

    return (
        <>
            <div className='py-12'>
                <Container>
                    <div className='-mx-[4px] my-5'>
                        <Slider {...settings}>
                    {
                        data.map(item => (
                            <Products  key={item.id} ptitle={item.title} pprice={item.price} productImg={item.thumbnail} />
                        ))
                    }
                </Slider>
                    </div>
                </Container>
            </div>
        </>
    )
}

export default ProductSlideTwo
