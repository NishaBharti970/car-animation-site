"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function StatsSection() {
  useEffect(() => {
    gsap.from(".stat-card", {
      y: 80,
      opacity: 0,
      scale: 0.95,
      duration: 0.9,
      stagger: 0.18,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".stats-wrapper",
        start: "top 85%",
      },
    })
  }, [])

  const stats = [
    { value: "58%", text: "Increase in pick up point use", color: "bg-lime-400" },
    { value: "27%", text: "Increase in pick up point use", color: "bg-neutral-800 text-white" },
    { value: "23%", text: "Decreased in customer phone calls", color: "bg-sky-400" },
    { value: "40%", text: "Decreased in customer phone calls", color: "bg-orange-500" },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center py-24">
      <div className="stats-wrapper grid grid-cols-1 md:grid-cols-2 gap-12">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`stat-card p-12 rounded-3xl shadow-2xl ${s.color}`}
          >
            <h2 className="text-6xl font-bold mb-4">{s.value}</h2>
            <p className="text-lg">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}