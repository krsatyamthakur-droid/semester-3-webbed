import React from 'react'


const Productlist = () => {
    let navigate=userNavigate();
  const products=[
    {id:1,
        name:"spiderman brand new day",
        price: 1099

    },
    {
        id:2,
        name:"Avanger doomsday",
        price: 1099
    }
  ]
  function handleClick(id){
    console.log(id);
    navigate(`/product/${id}`);
  }
  return (
    <div>
      {products.map((product=>{
  return (
    <>
    <li onClick={()=> handleClick(product.id)}>{product.name} - {product.price}</li>
    </>
  )
}))}
    </div>
  )
}

export default Productlist;
