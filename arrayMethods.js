numbers=[2,3,4,5,6,7,8,9]
const cart={
    user:{},
    items:[
        {product:{id:1,price:100},quantity:10},
        {product:{id:2,price:10},quantity:102},
        {product:{id:3, price:100},quantity:8},
    ],
    
};
const totalPrice=cart.items.reduce((acc,val)=>{
    return (acc +=val.product.price*val.quantity);
},0);
console.log(totalPrice)

// find

 const result=cart.items.find((item)=>item.product.id===2);
 console.log(result)

//  sort
