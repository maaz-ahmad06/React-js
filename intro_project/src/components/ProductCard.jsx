import React from 'react'

// const ProductCard = (props) => {
    // console.log(props)
    // const ProductCard = ({data}) => {

const ProductCard = ({data}) => {
  return (
    <>
      <div className='border-2 border-gray-300 max-w-60 p-4 rounded-lg shadow-md'>
        <h1 className='text-xl font-bold'>{data.title}</h1>
        <p>{data.description}</p>
        <p className='text-lg font-bold'>{data.price}</p>
        <p className='text-gray-600'>Available Stock: {data.availableStock}</p>
      </div>
    </>
  )
}

export default ProductCard
