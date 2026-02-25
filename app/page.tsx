"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const carRef = useRef<HTMLImageElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const lettersRef = useRef<HTMLSpanElement[]>([]
)

  useEffect(() => {
    const car = carRef.current!
    const trail = trailRef.current!
    const letters = lettersRef.current
    const dashLine = document.getElementById("dashLine")!

    const carWidth = 220
    const endX = window.innerWidth - carWidth

    gsap.to(car, {
      x: endX,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
      },
      onUpdate: () => {
        const carX = gsap.getProperty(car, "x") as number
        const carCenter = carX + carWidth / 2

        // Reveal letters
        letters.forEach((letter) => {
          const rect = letter.getBoundingClientRect()
          letter.style.opacity = carCenter >= rect.left ? "1" : "0"
        })

        // Glow trail ONLY behind car
        gsap.set(trail, { width: carX })

        // Dashed line ONLY in front of car
        gsap.set(dashLine, {
          left: carCenter,
          width: window.innerWidth - carCenter,
        })
      },
    })
  }, [])

  const text = "WELCOME ITZFIZZ"

  return (
    <div style={{ background: "#0f172a", minHeight: "200vh" }}>

      {/* ===== TOP BOXES ===== */}
      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          display: "flex",
          gap: 20,
          zIndex: 9999,
        }}
      >
        <StatBox gradient="linear-gradient(135deg,#D9FF4A,#A6FF00)">
          <b style={{ fontSize: 52 }}>58%</b><br />
          Increase in pick up point use
        </StatBox>

        <StatBox gradient="linear-gradient(135deg,#2C2C2C,#111)" color="#fff">
          <b style={{ fontSize: 52 }}>27%</b><br />
          Increase in pick up point use
        </StatBox>
      </div>

      {/* ===== BOTTOM BOXES ===== */}
      <div
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          display: "flex",
          gap: 20,
          zIndex: 9999,
        }}
      >
        <StatBox gradient="linear-gradient(135deg,#4FACFE,#00F2FE)">
          <b style={{ fontSize: 52 }}>23%</b><br />
          Decreased in customer phone calls
        </StatBox>

        <StatBox gradient="linear-gradient(135deg,#FF7A18,#FF3D00)">
          <b style={{ fontSize: 52 }}>40%</b><br />
          Decreased in customer phone calls
        </StatBox>
      </div>

      {/* ===== ANIMATION SECTION ===== */}
      <div ref={sectionRef} style={{ height: "100vh" }}>
        <div
          style={{
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "sticky",
            top: 0,
          }}
        >
          {/* ROAD */}
          <div
            style={{
              width: "100vw",
              height: 200,
              position: "relative",
              background:
                "linear-gradient(90deg,#5B2EFF 0%, #0F172A 100%)",
              overflow: "hidden",
            }}
          >
            {/* Glow trail (behind car) */}
            <div
              ref={trailRef}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                height: "100%",
                width: 0,
                background: "rgba(0,255,255,0.35)",
                filter: "blur(25px)",
                zIndex: 1,
              }}
            />

            {/* Dynamic dashed line (front only) */}
            <div
              id="dashLine"
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                width: 0,
                height: 6,
                transform: "translateY(-50%)",
                background:
                  "repeating-linear-gradient(90deg, white 0px, white 40px, transparent 40px, transparent 80px)",
                zIndex: 2,
              }}
            />

            {/* Road edge lines */}
            <div
              style={{
                position: "absolute",
                top: 6,
                width: "100%",
                height: 2,
                background: "rgba(255,255,255,0.4)",
                zIndex: 2,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 6,
                width: "100%",
                height: 2,
                background: "rgba(255,255,255,0.4)",
                zIndex: 2,
              }}
            />

            {/* TEXT */}
            <div
              style={{
                position: "absolute",
                top: "28%",
                left: "5%",
                fontSize: "6rem",
                fontWeight: "bold",
                display: "flex",
                zIndex: 5,
                color: "white",
                letterSpacing: 2,
              }}
            >
              {text.split("").map((char, i) => (
                <span
                  key={i}
                  ref={(el) => (lettersRef.current[i] = el!)}
                  style={{ opacity: 0 }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>

            {/* CAR */}
            <img
              ref={carRef}
              src="/car.png"
              alt="car"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: 200,
                zIndex: 10,
                filter: "drop-shadow(0 20px 20px rgba(0,0,0,0.6))",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatBox({
  children,
  gradient,
  color = "#111",
}: any) {
  return (
    <div
      style={{
        background: gradient,
        color,
        padding: "28px 32px",
        borderRadius: 22,
        fontFamily:
          "Inter, system-ui, -apple-system, Segoe UI, Roboto",
        fontSize: 18,
        fontWeight: 500,
        maxWidth: 300,
        lineHeight: 1.35,
        boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        backdropFilter: "blur(10px)",
      }}
    >
      {children}
    </div>
  )
}