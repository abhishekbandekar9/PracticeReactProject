import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./cart_list.css";
import { removeItemCart,removeAllItem } from "./reduxx/slice";
import { useNavigate } from "react-router";

export default function Cartlist () {
      const dispatch=useDispatch()
      const navigate=useNavigate()
  const cartListItem = useSelector((state) => state.cart2.cartItem);
  console.log("cartListItem", cartListItem);

const[cartItm,setCartItm]=useState(cartListItem)
  function manageQty(id,qty){

    var quantity=parseInt(qty)> 1?parseInt(qty):1;
    const cartItemUpdated=cartItm.map((item)=>{
     return item.id == id ?
     {...item,quantity}:item
    })
    setCartItm(cartItemUpdated)
  }
const handlePlaceOrder=()=>{
    localStorage.clear();
    dispatch(removeAllItem());
    navigate("/")
} 
  useEffect(()=>{
    setCartItm([...cartListItem])
  },[cartListItem])
  
  return <>
      <div className="cart-container">
        <div className="cart-header">
          <h2>Cart List </h2>
          <span>{cartItm.length} items</span>
        </div>
        {cartItm.map((data, index) => {
          return ( <div key={index} className="cart-item">
              <div className="item-info">
                <img src={data.thumbnail} />
                <div className="item-details">
                  <h4>{data.title}</h4>
                  <p>{data.brand}</p>
                </div>
              </div>

              <div className="item-actions">
                <div style={{display:'flex'}}>
                    <input value={data.quantity?data.quantity:1} style={{margin:'20px'}} onChange={(event)=> manageQty(data.id,event.target.value)} type="number" placeholder="enter Qty"></input>
                  <div>
                    <span className="item-price">${(data.quantity ?data.quantity*data.price:data.price).toFixed(2)}</span>
                    <button className="cart-btn-rm" onClick={()=> dispatch(removeItemCart(data))}>remove</button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        <div className="cart-footer">
          Total : ${(cartItm.reduce((sum, item) => item.quantity ? sum +(item.quantity*item.price):sum+item.price, 0)).toFixed(2)}
        </div>
        <button className="cart-btn" onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </>
};

// export default Cartlist;
