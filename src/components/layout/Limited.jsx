import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Flex from '../Flex'
import Products from '../Products'
import Container from '../Container'

const Limited = () => {
    const [data, setData] = useState([])

    useEffect(() => {

        async function alldatas() {
            let pdata = await axios.get("https://dummyjson.com/products")
            

            setData(pdata.data.products.slice(3, 7))
        }
        alldatas()

    }, [])
  return (
    <>
        <div className='py-7'>
            <Container>
                <Flex className={'gap-x-5 -mx-3.5 '}>
                {
                    data.map(item => (
                        <Products
                            key={item.id}
                            productImg={item.thumbnail}
                            ptitle={item.title}
                            pprice={`$${item.price}`}
                        />
                    ))
                }
            </Flex>
            </Container>
        </div>
    </>
  )
}

export default Limited
