"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react"; // icon library
import { useState } from "react";

export default function NavMobile(){

    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    return (
<>      {/* Mobile menu button */}
        <div className="tooggle">
          <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div> 

          

      {/* Mobile menu */}
      {menuOpen && (
         <div className="xs:hidden flex-col flex absolute left-0 top-32  w-50 p-6 z-100   pb-4 space-y-3 bg-white shadow">
            <Link className=" p-4! border-b border-gray-300 hover:bg-blue-600 hover:text-white" href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link className=" p-4! border-b border-gray-300 hover:bg-blue-600 hover:text-white" href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
            <Link className=" p-4! border-b border-gray-300 hover:bg-blue-600 hover:text-white" href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link className=" p-4! border-b border-gray-300 hover:bg-blue-600 hover:text-white" href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link className=" p-4! border-b border-gray-300 hover:bg-blue-600 hover:text-white" href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
        </div>
      )}
    
</>

    )
}