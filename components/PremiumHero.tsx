"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function PremiumHero() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const carRef = useRef<HTMLDivElement | null>(null)
  const revealRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {

      // ⭐ CAR MOVEMENT
      gsap.fromTo(
        carRef.current,
        { x: window.innerWidth * 0.5 },
        {
          x: -window.innerWidth * 0.8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=2000",
            scrub: 1.5,
            pin: true,
          },
        }
      )

      // ⭐ TEXT REVEAL (mask width grows)
      gsap.fromTo(
        revealRef.current,
        { width: 0 },
        {
          width: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=2000",
            scrub: 1.5,
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ROAD STRIP */}
      <div className="relative w-full h-[220px] flex items-center bg-green-400 overflow-hidden">

        {/* TEXT REVEAL CONTAINER */}
        <div
          ref={revealRef}
          className="
            absolute left-0 top-0 h-full
            flex items-center
            bg-green-400
            overflow-hidden
            whitespace-nowrap
          "
        >
          <h1 className="text-[120px] font-extrabold tracking-[0.25em] text-black pl-10">
            WELCOME ITZFIZZ
          </h1>
        </div>

        {/* CAR */}
        <div
          ref={carRef}
          className="absolute right-0 bottom-[-20px]"
        >
          <Image
            src="/car.png"
            alt="Car"
            width={700}
            height={350}
            priority
          />
        </div>

      </div>
    </section>
  )
}