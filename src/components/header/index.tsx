'use client'
import { ShoppingCart,  PackageCheck, CircleUserRound, Handshake } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';
import Link from "next/link"



export default function Header() {
  return (
       
    <header className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center w-full bg-green-100 ">
    <div className="grid justify-items-start  " >
    <Image 
        className="object-contain"
        src="/logotipo.png"          
        alt="Logo da Associação" 
        width={1000} 
        height={1000}  
        style={{ 
          width: '100px',  
          height: '100px',
        }}
        priority                  
      />
    </div>
    
    <div className="grid grid-flow-col auto-cols-max gap-3 justify-end justify-items-end items-center ">
    
   <Button variant={'outline'} className="cursor-pointer">
    <Link href="/Carrinho" className="flex items-center gap-2">
      <ShoppingCart />carrinho
    </Link>
   </Button>

      <Button variant={'outline'} className="cursor-pointer"> 
        <Link href="Login" className="flex items-center gap-2">
        <CircleUserRound/>Login 
        </Link>
        </Button>

      <Button variant={'outline'} className="cursor-pointer"> 
      <Link href="ShopPlace" className="flex items-center gap-2">
      <PackageCheck/> Produtos
      </Link>
        </Button>

      <Button variant={'outline'} className="cursor-pointer"> 
      <Link href="/" className="flex items-center gap-2">
      <Handshake/>Sobre
      </Link>
      </Button>

    </div>

  </header>
  )}
   