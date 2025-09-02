import React from 'react'
import women from "../../assets/women.png"
import men from "../../assets/men.png"
import Flex from '../Flex'
import Container from '../Container'
const Sport = () => {
  return (
    <>
        <div className='py-10'>
            <Container>
                <Flex className={"justify-between"}>
                <div className='w-[48%]'>
                    <img className='w-full' src={women}></img>
                </div>
                <div className='w-[48%]'>
                    <img className='w-full' src={men}></img>
                </div>
            </Flex>
            </Container>
        </div>
    </>
  )
}

export default Sport
