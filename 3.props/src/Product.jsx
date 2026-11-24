import React from 'react'

function Product(props) {
    console.log(props)
  return (
    <div>
        <div>Ürün Bilgileri </div>

        <div>
        <div>İsim:{props.product.name}</div>
        <div>Fiyat: {props.product.price} TL</div>
        </div>
        
    </div>
  )
}

export default Product