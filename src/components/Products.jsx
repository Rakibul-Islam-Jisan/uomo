import React from 'react'
import Flex from './Flex'
import { IoGitCompareSharp } from "react-icons/io5";
import { FaCartArrowDown } from "react-icons/fa6";
import { GrOverview } from "react-icons/gr";
import { FaHeart } from "react-icons/fa";
import { Link } from 'react-router-dom';
const Products = ({productImg, ptitle, pprice}) => {
  return (
    <>
        <div className='mx-4 shadow-[10px_10px_62px_-21px_rgba(66,68,90,1)]'>
            <div className='bg-[#EFF0F2] group relative'>
                <img src={productImg}></img>
                 <div className='w-full h-[0px] pr-5 opacity-0 group-hover:h-[150px] group-hover:opacity-100 transition-all duration-500 ease-in-out 
 overlay bg-white/70 absolute bottom-[0px]'>


            <div className='flex flex-col  gap-3 pt-5 items-end'>
              <Link to="/">
                <Flex className={'gap-2'}>
                <h3>Compare</h3>
                <IoGitCompareSharp />
              </Flex>
              </Link>
              
              <Link to="/">
                <Flex className={'gap-2'}>
                <h3>Add to Cart</h3>
                <FaCartArrowDown />
              </Flex>
              </Link>
              
              <Link to="/">
                <Flex className={'gap-2'}>
                <h3>Add to WishLisht</h3>
                <FaHeart />
              </Flex>
              </Link>
            </div>

          </div>
            </div>
            <Flex className={"justify-between py-4 px-1"}>
                <h3>{ptitle}</h3>
                <h3>{pprice}</h3>
            </Flex>
        </div>
    </>
  )
}

export default Products
