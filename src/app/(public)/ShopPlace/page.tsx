"use client"
import {Card,  CardDescription, CardHeader, CardTitle,  } from "@/components/ui/card"
const produtos =[
    {
        produto : 'tapete',
        src :'/trico.jpg'
    },
    {
          produto : "vaso",
          src: '/madeira.jpg'
    },
    {
        produto :' bolsa',
        src : '/bolsas.jpg'
    }
]
  
export default function Loja() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1 p-1 cursor-pointer" > 
          {produtos.map((item, index) => (
            <Card key={index} className="rounded-none border overflow-hidden flex flex-col w-full aspect-square mx-auto shadow-sm">
              
              
              <div className="w-full h-[75%] bg-gray-50 relative flex items-center justify-center p-0">
                <img 
                  src={item.src} 
                  alt={item.produto} 
                 
                  className="w-full h-full object-cover" 
                />
              </div>
              
              
              <CardHeader className="h-[25%] p-1 bg-white border-t flex flex-col justify-center px-2">
                <CardTitle className="capitalize text-xs font-semibold truncate leading-tight">{item.produto}</CardTitle>
                <CardDescription className="text-[10px] text-gray-500 truncate leading-none mt-0.5">Decoração artesanal</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      )
     
  }