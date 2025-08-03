// import clsx from 'clsx'

// const navigation = [
//   { name: 'Home', href: '#', current: true },
//   { name: 'Blog', href: '#', current: false },
//   { name: 'About', href: '#', current: false },
//   { name: 'Contact', href: '#', current: false },
//   { name: 'Shop', href: '#', current: false },
// ]


// export default function Navbar() {

//     const showActive=(e)=>{
//        const menuName=  e.target.textContent;
//        navigation.map(item=>{
//         if(item.name===menuName){
//             item.current=true;
//         }
//         else{
//             item.current=false;
//         }
//        })
//     }

//   return (
    
//     <>
//       {navigation.map(item => (
//             <nav className="nav">
//                <ul>
//                     <li>
//                         <a href={item.href} key={item.name} style={{ borderColor: '#E6EFFD' }}  className={clsx('text-black !px-6 !py-2 border-#E6EFFD border-2 hover:!border-blue-600 rounded-2xl', item.current?"text-white bg-blue-600":"")} onClick={showActive}>
//                             {item.name}
//                         </a>
//                     </li>
//                 </ul> 
//             </nav>
//         ))}
//     </>

// )
// }

// components/Navbar.js
"use client";

import Link from "next/link";

const Navbar = () => {
 

  return (
    <nav className="nav ">
        <div className="flex grow space-x-8 gap-6 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/shop">Shop</Link>
        </div>

    </nav>
  );
};

export default Navbar;
