import Image from 'next/image'
import React from 'react'

import AuthCarousel from '../_components/auth-carousel'
import LoginContainer from './_components/login-container'

export default function LogInView() {
  const images = [
    <Image
      key="1"
      src="/assets/login-images/login-image-1.png"
      alt="first background"
      fill
      className="object-cover"
    />,
    <Image
      key="2"
      src="/assets/login-images/login-image-2.png"
      alt="second background"
      fill
      className="object-cover"
    />,
    <Image
      key="3"
      src="/assets/login-images/login-image-3.png"
      alt="third background"
      fill
      className="object-cover"
    />,
  ]

  return (
    <div className="flex h-screen flex-row">
      <div className="flex flex-1 flex-col items-center bg-white">
        <div className="w-full">
          <div className="flex justify-center bg-primary px-40 py-9">
            <Image
              src="/assets/rda-horizontal-white-logo.png"
              alt="Logo RDA"
              width={312}
              height={140}
              className="object-contain"
            />
          </div>
          <LoginContainer />
        </div>
      </div>

      <div className="relative h-screen flex-1">
        <AuthCarousel images={images} />
      </div>
    </div>
  )
}
