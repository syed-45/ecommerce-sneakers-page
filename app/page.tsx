"use client"
import { useState } from "react";
import { Header } from "./components/header";
import { Main } from "./components/main";
import { MobileMenu } from "./components/mobile-menu";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [numOfItemsInCart, setNumOfItemsInCart] = useState(0)

  return (
    <div className="min-h-screen min-w-[365px] max-w-7xl md:mx-auto md:px-5 flex flex-col font-sans bg-white">
      <Header
        setIsMenuOpen={setIsMenuOpen} 
        showCart={showCart}
        setShowCart={setShowCart} 
        numOfItemsInCart={numOfItemsInCart}
      />
      <Main
        showCart={showCart} 
        setShowCart={setShowCart} 
        numOfItemsInCart={numOfItemsInCart}
        setNumOfItemsInCart={setNumOfItemsInCart}
      />
      <MobileMenu
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />
    </div>
  );
}