import React, { useEffect } from "react";
import "./productcard.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem,addCartItem,removeItemCart } from "./reduxx/slice";
import { fetchProducts } from "./reduxx/productSlice";
const imgg = "/logo192.png";

const ItemCard = () => {
  const dispatch = useDispatch();
  const cartVal = useSelector((state) => state.cart2.value1);
  var itemCart=useSelector((state) => state.cart2.cartItem);
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  const productRes = useSelector((state) => state.products.items);
  console.log("productRes", productRes);
  return (
    <>
    <div className="grid">
     {
        productRes.length > 0 && productRes.map((item,index)=>{
        return <div className="product-card" key={index}>
        <img src={item.thumbnail} style={{maxWidth:'stretch'}}></img>
        <div className="content" style={{margin:'10px'}}>
        <div className="product-title">{item.title}</div>
                <div className="brand">{item.brand}</div>
        <div className="price">{item.price}</div>
        <div className="rating">{item.rating}</div>
        {
            itemCart.find(cartItem=> cartItem.id === item.id) ? 
             
             <button className="cart-btn-rm" onClick={()=> dispatch(removeItemCart(item))} >Remove From Cart</button>
:        <button className="cart-btn" onClick={()=> dispatch(addCartItem(item))}>Add To Cart</button>

        }
        </div>
         </div>
        })
     }
    </div>
      {/* <div className="bodyT">
        <div className="product-card">
          <img src={imgg} alt="Product Image" className="product-image" />

          <div className="product-info">
            <h2 className="product-title">Wireless Headphones</h2>

            <p className="product-description">
              High-quality wireless headphones with noise cancellation.
            </p>

            <div className="product-footer">
              <span className="price">$79.99</span>
              <div className="product-footer-second">
                <button
                  onClick={() => dispatch(addItem(5))}
                  className="cart-btn"
                >
                  Add to Cart
                </button>
                {cartVal > 0 ? (
                  <button
                    onClick={() => dispatch(removeItem(5))}
                    className="cart-btn-rm"
                  >
                    Remove frm cart
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default ItemCard;
