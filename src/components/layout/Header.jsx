import React, { useState } from 'react'
import Flex from '../Flex'
import { Link } from 'react-router-dom'
import logo from "../../assets/logo.png"
import { CiSearch, CiUser, CiHeart , CiShoppingCart   } from "react-icons/ci";
import { FaBarsStaggered } from "react-icons/fa6";
import Container from '../Container';
const Header = () => {
    const [show, setShow] = useState(false)

  return (
    <>
        <div className='py-8'>
           <Container>
             <Flex className={"justify-between"}>
                <div>
                   <Flex>
                    <Link to="/"> <img src={logo}></img></Link>

                <ul className='flex pl-10 items-center gap-9'>
                    <Link to="/"><li className='font-semibold'>Home</li></Link>
                    <Link to="/shop"><li className='font-semibold'>Shop</li></Link>
                    <Link to="/collection"><li className='font-semibold'>Collection</li></Link>
                    <Link to="/journal"><li className='font-semibold'>Journal</li></Link>
                    <Link to="/lookbook"><li className='font-semibold'>Lookbook</li></Link>
                </ul>
                   </Flex>
                </div>
                <div>
                    <Flex className={"gap-8"}>
                        <CiSearch className='font-bold text-[20px]'/>
                        <div onClick={()=>setShow(!show)} className='relative'><CiUser className='font-bold text-[20px]'/>
                        {
                            show && (
                                <div className='w-[300px] absolute px-4 pt-10 right-0 top-8 z-50 h-[300px] bg-[#F5E6E0] border-2 rounded-3xl'>
                                <form className='flex flex-col gap-4'>
                                                                    <input className='w-[270px] py-4 mb-3 border pl-4' placeholder='Enter Your Email'></input>
                                <input className='w-[270px] py-4 border pl-4' placeholder='Enter Your Password'></input>
                                <button className='py-3.5 px-8 mx-auto bg-black text-white'>Login</button>
                                </form>
                        </div>
                            )
                        }
                        </div>
                        <CiHeart className='font-bold text-[20px]'/>
                        <CiShoppingCart className='font-bold text-[20px]'/>
                        <FaBarsStaggered className='font-bold text-[20px]'/>
                    </Flex>
                </div>
            </Flex>
           </Container>
        </div>
    </>
  )
}

export default Header
