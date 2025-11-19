"use client";

import { MouseParallax } from "react-just-parallax";
import Image from "next/image";
import { lobster } from "@/config/fonts";
import Link from "next/link";

function HeroSection() {
  return (
    <div className="w-screen h-[calc(100vh-64px)] flex justify-center items-center overflow-hidden relative">
      <MouseParallax strength={0.01} isAbsolutelyPositioned>
        <Image
          src="/parallax/layer-1.jpg"
          alt="Background"
          fill
          style={{
            objectFit: "cover",
            transform: "scale(1.05)",
          }}
        />
      </MouseParallax>

      <MouseParallax strength={0.03} isAbsolutelyPositioned>
        <Image
          src="/parallax/layer-2.png"
          alt="Foreground"
          fill
          style={{
            objectFit: "cover",
            transform: "scale(1.1)",
          }}
        />
      </MouseParallax>

      <MouseParallax strength={0.08} isAbsolutelyPositioned>
        <div className="w-full h-full flex flex-col justify-center items-center text-center text-white z-10 px-4">
          <h1
            className={`${lobster.className} text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg`}
          >
            Welcome to My Shop
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl drop-shadow-md opacity-90">
            Discover the best products curated just for you. Start exploring
            now!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="/dashboard"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </MouseParallax>
    </div>
  );
}

export default HeroSection;
