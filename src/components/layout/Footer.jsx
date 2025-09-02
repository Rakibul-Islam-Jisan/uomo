import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import logo from "../../assets/logo.png"
const Footer = () => {
  return (
    <>
        <div className='bg-[#E4E4E4] py-10'>
            <Container>
                <Flex className={"justify-between"}>
                    <div>
                        <img src={logo}></img>
                        <p className='font-semibold text-[15px] py-7'>1418 River Drive, Suite 35 Cottonhall, CA 9622
United States</p>
<div className='flex flex-col gap-1'>
    <a className='font-medium text-[14px]'>sale@uomo.com</a>
<a className='font-medium text-[14px]'>+1 246-345-0695</a>
</div>
                    </div>
                    <div>
                        <ul>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Affiliates</li>
                            <li>Blog</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Affiliates</li>
                            <li>Blog</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Affiliates</li>
                            <li>Blog</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                </Flex>
            </Container>
        </div>
    </>
  )
}

export default Footer
