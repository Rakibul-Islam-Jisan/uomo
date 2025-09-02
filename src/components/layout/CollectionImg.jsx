import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import left from "../../assets/left.png"
import rightone from "../../assets/righttwo.png"
import righttwo from "../../assets/rightthree.png"
import rightthree from "../../assets/rightfour.png"
const CollectionImg = () => {
  return (
    <>
        <div className='py-10'>
            <Container>
                <Flex className={"justify-between"}>
                    <div className='w-[48%]'><img className='w-full' src={left}></img></div>
                    <div className='flex flex-col gap-5 w-[48%]'>
                        <img className='w-full' src={rightone}></img>
                        <Flex className={"justify-between "}>
                            <img className='w-[48%]' src={righttwo}></img>
                            <img className='w-[48%]' src={rightthree}></img>
                        </Flex>
                    </div>
                </Flex>
            </Container>
        </div>
    </>
  )
}

export default CollectionImg
