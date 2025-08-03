'use client'
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { fetchCategories } from '../../../services/fetchCategories';

export default function CategorySection(){

    const [categories, setCategories]=useState([])
    const [loading, setLoading]= useState(true)
    

    useEffect(() => {
        // setMounted(true);
        fetchCategories()
           .then((data) => {
             setCategories(data);
             setLoading(false);
           })
           .catch((err) => {
             console.error('Error fetching categories:', err);
             setLoading(false);
           });
       }, []);
    if (loading) {
        return (
            <section className="categories">
            <div className="container">
                <div className="categories-wrapper">
                    <h2 className="section-heading">Popular Categories</h2>
                    <div className="categories-card-wrapper">
                    <p style={{textAlign:"center", margin:"0 auto",minHeight:"200px", translateX:"50%"}}>Loading categories...</p>
                       
                    
                    </div>
                </div>
            </div>
          </section>
        
        )
    }

    return(
        <>
              <section className="categories">
    <div className="container">
        <div className="categories-wrapper">
            <h2 className="section-heading">Popular Categories</h2>
            <div className="categories-card-wrapper">
                {
                    categories.map((cat)=>{
                       return(
                       <a href="#" key={cat.id}>
                         <div className="category-card" >
                        <div className="image">
                            <Image src={cat.image.src} alt=""
                            width={145}
                            height={145}
                            />
                        </div>
                        <div className="category-data">
                            <p className="category-name">{cat.name}</p>
                            <span className="product-count"> {cat.count} Products</span>
                        </div>
                    </div>
                       </a>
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

