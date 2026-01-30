'use client'

import Autoplay from 'embla-carousel-autoplay'
import { ReactNode } from 'react'

import { Carousel, CarouselContent, CarouselItem } from 'ui'

interface AuthCarouselProps {
  images: ReactNode[]
}

export default function AuthCarousel({ images }: AuthCarouselProps) {
  return (
    <Carousel
      className="size-full p-0"
      plugins={[Autoplay({ delay: 6000, stopOnInteraction: false })]}
      opts={{
        loop: true,
      }}
    >
      <CarouselContent className="h-screen">
        {images.map((img, index) => (
          <CarouselItem key={index} className="bg-primary p-0">
            <div className="relative h-screen w-full">{img}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
