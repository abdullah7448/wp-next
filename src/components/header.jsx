'use client'; // If you're using App Router (in /app folder)
import { useEffect ,useRef, useState} from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,         // menu
  faSearch,       // search
  faUser,         // user
  faHeart,        // heart
  faShuffle,      // shuffle
  faShoppingCart,  // cart
  faLaptop,
  faMicrochip,
  faComputerMouse,
  faMobileScreenButton,
  faGamepad,
  faTv,
  faCamera,
  faHeadphones
} from '@fortawesome/free-solid-svg-icons';
import "../css/styles.css"
import Link from 'next/link';
import Navbar from '../components/navbar';
import NavMobile from './nav-mobile';
import { fetchCategories } from '../../services/fetchCategories';



export default function Header (){
    //all categories button
    const [menuVisible, setmenuVisible]=useState(false);
    const [categories, setCategories]=useState([]);
    const headerLeftRef= useRef(null)

    const toogleMenu = (e) =>{
        e.stopPropagation();
        setmenuVisible((prev)=>!prev);
    }

    useEffect(()=>{
        //category fetch
        fetchCategories()
        .then((data)=>{
            setCategories(data);

        })

        //menu
       const closeMenu =(e)=>{
        if(  headerLeftRef.current && !headerLeftRef.current.contains(e.target)){
            setmenuVisible(false)
        }
       }
       document.body.addEventListener('click', closeMenu);
       return () => {
        document.body.removeEventListener('click', closeMenu);
      };

      //fetch category
      

    },[menuVisible])
   
    return(
        <>
             <header className="header">
        <div className="header-wrapper">
            <div className={`header-left ${menuVisible? 'view-left-header':''}`} id="header-left" ref={headerLeftRef}>
                <div className="category-list-title">
                    <div className="icon">
                    <FontAwesomeIcon style={{width:'20px',}} icon={faBars} />
                    </div>
                    <span className='span'>All Categories</span>
                </div>
                {
                    categories.map((category)=>{
                        return(
                            <a href="#" key={category.id}>
                                <div className="category" >
                            {/* <FontAwesomeIcon style={{width:'20px',}} icon={faComputerMouse}  /> */}
                           <div className="image">
                           <Image src={category.image.src} alt=""
                            width={40}
                            height={40}
                            />
                           </div>
                                <span className="span">{category.name}</span>
                            </div>
                            </a>
                        )
                    })
                }
{/*                 
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faMicrochip}  />
                    <span className="span">category name</span>
                </div>
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faMobileScreenButton} />
                    <span className="span">category name</span>
                </div>
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faGamepad}  />
                    <span className="span">category name</span>
                </div>
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faTv} />
                    <span className="span">category name</span>
                </div>
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faCamera} />
                    <span className="span">category name</span>
                </div>
                <div className="category">
                <FontAwesomeIcon style={{width:'20px',}} icon={faHeadphones} />
                    <span className="span">category name</span>
                </div> */}

            </div>
            <div className="header-right">
                <div className="header-upper-layer">
                    
                   
                    <Link href='/' className="logo">
                         
                         <Image
                            src="/logo-placeholder.png"        // from /public
                            alt="Hero"
                            width={200}
                            height={60} 
                            priority
                        />
                    </Link>
                    <div className="user-top">
                        <div className="user">
                            <FontAwesomeIcon icon={faUser} />
                            </div>
                        </div>
                    <div className="search">
                        <form className="form" action="">
                            <input className="input" type="text" placeholder="Search for products"/>
                            <div className="icon">
                            <FontAwesomeIcon icon={faSearch}  />
                            </div>
                        </form>
    
                    </div>
                    <div className="contact">
                         <div className="suppport">
                            {/* <img className="img" src="./images/support.svg" alt=""/> */}
                            <Image
                            src="/support.svg"        // from /public
                            alt="Hero"
                            width={35}
                            height={35}
                             />
                            <div className="support-link">
                                <h6 className="h6">24 Support</h6>
                                <a className="a" href="tel:+1 212-334-0212">+1 212-334-0212</a>
    
                            </div>
                            
                         </div>
                         <div className="worldwide">
                            {/* <img className="img" src="./images/worldwide.svg" alt=""/> */}
                            <Image
                            src="/worldwide.svg"        // from /public
                            alt="Hero"
                            width={35}
                            height={35}
                             />
                            <div className="worldwide-link">
                                <h6 className="h6">Worldwide</h6>
                                <a className="a" href="#">Free Shipping</a>
    
                            </div>
                         </div>
                    </div>
                </div>
                <div className="header-bottom-layer">
                    <div className="mobile-menu">
                            <NavMobile/>
                    </div>
                    <div className="search-bottom-layer search">
                        <form className="form" action="">
                            <input className="input" type="text" placeholder="Search for products"/>
                            <div className="icon">
                            <FontAwesomeIcon icon={faSearch} />
                            </div>
                        </form>
    
                    </div>
                    <div className="all-categories" id="all-categories-button" onClick={toogleMenu}>
                            <div className="icon">
                            <FontAwesomeIcon icon={faBars}  />
                            </div>
                            <a className="a" href="#">All Categories</a>
                    </div>
                    <Navbar></Navbar>
                    <div className="header-icons hide-header-icons">
                        <div className="user">
                        <FontAwesomeIcon icon={faUser} />
                        </div>
                       
                        <div className="favourite">
                        <FontAwesomeIcon icon={faHeart}  />
                            <span className="counter">
                                0
                            </span>
                       
                        </div>
                        <div className="cart">
                            <div className="icon">
                            <FontAwesomeIcon icon={faShoppingCart}  />
                                <span className="counter">
                                    0
                                </span>
                            </div>
                            <span>$0.00</span>
                        </div>
                    </div>
                   
                </div>
            </div>
        </div>
  </header>
        </>
    )

}