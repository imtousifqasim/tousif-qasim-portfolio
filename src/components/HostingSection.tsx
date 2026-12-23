"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, Check, Code, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"

const companies = [
  {
    name: "DigiX",
    url: "https://digix.com.pk",
    since: "Since September 2025",
    image: "/digix-home.webp",
    description: "Web hosting for customers in Pakistan and abroad, built on NVMe storage, LiteSpeed and cPanel.",
    features: ["Shared & WordPress hosting", "Python & Node.js hosting", "Cloud VPS", "Domains & SSL"],
  },
  {
    // No screenshot yet: add one to /public and set `image` once cloudxhost.org is online.
    name: "CloudX Host",
    url: "https://cloudxhost.org",
    since: "Since September 2026",
    image: null,
    description: "My second web hosting company. The whole project is custom coded, from the first page to the platform behind it.",
    features: ["Web hosting", "Fully custom coded", "Runs on my own custom-built solution"],
  },
]

export function HostingSection() {
  return (
    <section id="hosting" className="relative py-12 md:py-14 overflow-hidden bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="My Companies"
          title="Hosting Brands"
          highlighted="I Own"
          description="Need hosting along with your website? I run two web hosting companies of my own."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {companies.map((company, index) => (
            <motion.article
              key={company.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col rounded-[2rem] overflow-hidden border border-border bg-card dark:bg-white/[0.03] transition-all duration-500 hover:border-brand/40 hover:shadow-[0_20px_40px_rgba(0,103,75,0.1)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                {company.image ? (
                  <Image
                    src={company.image}
                    alt={`${company.name} website home page`}
                    fill
                    sizes="(max-width: 768px) 100vw, 620px"
                    className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#00674b] to-teal-600 text-white">
                    <Server className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true" />
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">{company.name}</span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-white/90">
                      <Code className="h-4 w-4" aria-hidden="true" />
                      Custom coded
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                  <h3 className="text-2xl font-extrabold text-foreground">{company.name}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{company.since}</p>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{company.description}</p>
                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {company.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-auto h-12 w-full sm:w-fit px-8 rounded-xl bg-[#00674b] hover:bg-[#00523b] text-white font-bold"
                  asChild
                >
                  <a href={company.url} target="_blank" rel="noopener">
                    Visit {company.name}
                    <ArrowUpRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
