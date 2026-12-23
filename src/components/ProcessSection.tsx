"use client"

import { motion } from "framer-motion"
import { ClipboardList, Code, MessageCircle, Rocket } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"

const steps = [
  { title: "Free consultation", text: "Message me on WhatsApp or use the contact form and tell me what you need.", icon: MessageCircle },
  { title: "Plan and price", text: "We agree on the pages, features, delivery time and price before work starts.", icon: ClipboardList },
  { title: "Design and build", text: "I build your website and share it with you for feedback.", icon: Code },
  { title: "Launch and support", text: "Your website goes live, and I stay available for support.", icon: Rocket },
]

export function ProcessSection() {
  return (
    <section id="process" className="relative py-12 md:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Process" title="How It" highlighted="Works" />

        <ol className="grid lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative flex gap-5 lg:flex-col"
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bg-brand/25 left-7 top-16 -bottom-4 w-px lg:left-[4.5rem] lg:right-0 lg:top-7 lg:bottom-auto lg:h-px lg:w-auto"
                />
              )}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#00674b] text-white">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  {index + 1}. {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
