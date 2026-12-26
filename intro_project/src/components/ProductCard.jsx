import React from 'react'

// const ProductCard = (props) => {
    // console.log(props)
    // const ProductCard = ({data}) => {

const ProductCard = ({data: { title, description, price, availableStock}}) => {
  return (
    <>
      <div className='border-2 border-gray-300 max-w-60 p-4 rounded-lg shadow-md'>
        <h1 className='text-xl font-bold'>{title}</h1>
        <p>{description}</p>
        <p className='text-lg font-bold'>{price}</p>
        <p className='text-gray-600'>Available Stock: {availableStock}</p>
      </div>
    </>
  )
}

export default ProductCard
