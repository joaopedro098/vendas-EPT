"use client"
import { Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious, } from "@/components/ui/carousel"
import {Card , CardContent} from "@/components/ui/card"

export default function Startpage() {
  const fotos = [
    { src: "/bolsas.jpg", alt: " Foto 1" },
    { src: "/arte.jpg", alt: " Foto 2" },
    { src: "/madeira.jpg", alt: " Foto 3" },
    {src :"/trico.jpg", alt : 'foto 4'}
  ]
  
  return (
    <div className="flex justify-center items-center w-full px-4">
      
      <Carousel className="w-[220px]">
        <CarouselContent>
          {fotos.map((foto, index) => (
            <CarouselItem key={index}>
              <div className="p-0.5"> 
                <Card className="overflow-hidden rounded-md">
                  <CardContent className="flex aspect-video items-center justify-center p-0">
                    <img 
                      src={foto.src} 
                      alt={foto.alt} 
                      className="w-full h-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
       
        <CarouselPrevious className="hidden sm:flex cursor-pointer"  />
        <CarouselNext className="hidden sm:flex cursor-pointer" />
      </Carousel>
    </div>
  )
}