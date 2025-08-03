'use client'
import { useState, useEffect } from 'react';

import Image from "next/image"
import { fetchProducts } from "../../../services/fetchProducts";


export default function Best_OfferSeciton(){
   const [products, setProducts]=useState([]);
   const [loading, setLoading]=useState(true);

   useEffect(()=>{
      fetchProducts()
      .then((data)=>{
         setProducts(data);
         setLoading(false);
      }).catch((err)=>{
         console.error("Error fetching products");
         setLoading(false);
      })

   },[])

if(loading){
    return(

      <section className="the-best-offers">
      <div className="container">
          <div className="best-offer-wrapper">
              <h2 className="section-heading">The Best Offers</h2>
              <div className="product-card-wrapper">
              <p style={{textAlign:"center", minHeight:"300px", translateX:"50%"}}>Loading products...</p>
            </div>
          </div>
      </div>
    </section>
    ) 
   
}

    return(
    <>
   

   <section className="the-best-offers">
    <div className="container">
        <div className="best-offer-wrapper">
            <h2 className="section-heading">The Best Offers</h2>
            <div className="product-card-wrapper">
            {
           
            products.slice(0, 4).map((product)=>{
         return(
            <div className="product-card" key={product.id}>
                     <div className="image">
                        <Image 
                     src={product.images[0].src} alt=""
                        width={145}
                        height={145}
                        
                        
                        />
                     </div>
                     <p className="product-title">{product.name}</p>
                     {/* <p className="brand">Apple MacBook</p> */}
                     <p className="stock-status"><i className="fa-solid fa-check"></i> <span>In stock</span></p>
                     <p className="price"><span>Price:</span> ${product.price}</p>
                     <a className="card-button" href="#"><p className="button-content"><span>Add to Cart</span> <i className="fa-solid fa-cart-shopping"></i></p></a>
                     <p className="sku"><span>SKU:</span>{product.sku}</p>
                     <div className="card-icons">
                        <i className="fa-solid fa-shuffle"></i>
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <i className="fa-regular fa-heart"></i>
                     </div>
                </div>
         )
      })
    }
                
                         </div>
        </div>
    </div>
  </section>
    </>

    )
}