"use client"
import { useState } from "react";
import { Header } from "./components/header";
import { Main } from "./components/main";
import { MobileMenu } from "./components/mobile-menu";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showCart, setShowCart] = useState(false)

  return (
    <div className="min-h-screen min-w-[365px] flex flex-col font-sans bg-white">
      <Header 
        setIsMenuOpen={setIsMenuOpen} 
        showCart={showCart}
        setShowCart={setShowCart} 
      />
      <Main 
        showCart={showCart} 
        setShowCart={setShowCart} 
      />
      <MobileMenu 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />
    </div>
  );
}


/**
  Collections
  Men
  Women
  About
  Contact

  $125.00
  50%
  $250.00

  0
  Add to cart 
 */