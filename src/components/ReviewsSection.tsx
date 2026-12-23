"use client"

import { useState, useCallback, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star, MessageCircle } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { FiverrIcon } from "@/components/FiverrIcon"

const reviewImages = [
  "https://i.postimg.cc/52fnQ5cJ/1.png",
  "https://i.postimg.cc/YCtbL65Z/2.png",
  "https://i.postimg.cc/dVJ4ZRMY/3.png",
  "https://i.postimg.cc/pLPq5QNx/4.png",
]

const reviewGroups = [
  {
    title: "Fiverr Reviews",
    icon: FiverrIcon,
    iconClass: "bg-[#1DBF73]",
    reviews: [
      { name: "Ahmed R.", country: "UAE", review: "Professional WHMCS integration. The automation system works flawlessly. Highly recommend for any hosting business needs.", rating: 5 },
      { name: "Sarah L.", country: "UK", review: "Transformed our outdated website into a modern, fast-loading masterpiece. Great attention to detail!", rating: 5 },
      { name: "Daniel K.", country: "Germany", review: "Excellent security audit and malware removal. My site is now faster and more secure than ever.", rating: 5 },
    ],
  },
  {
    title: "WhatsApp Reviews",
    icon: MessageCircle,
    iconClass: "bg-gradient-to-br from-green-500 to-emerald-600",
    reviews: [
      { name: "Mark Wilson", country: "", review: "Tousif fixed my hacked website within hours. Incredible turnaround time and very reasonable rates.", rating: 5 },
      { name: "Bilal Ahmed", country: "", review: "Third project with Tousif, never disappointed. Always on time and budget.", rating: 5 },
      { name: "Steven Cole", country: "", review: "Helped me set up my entire hosting business from scratch. Couldn't have done it without him.", rating: 5 },
    ],
  },
]

export function ReviewsSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isCarouselPaused, setIsCarouselPaused] = useState(false)

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % reviewImages.length)
  }, [])

  useEffect(() => {
    if (isCarouselPaused) return
    const interval = setInterval(nextImage, 3000)
    return () => clearInterval(interval)
  }, [isCarouselPaused, nextImage])

  return (
    <section id="reviews" className="relative py-12 md:py-14 overflow-hidden bg-muted/20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Client Reviews"
          title="What Clients"
          highlighted="Say"
          description="Trusted by clients worldwide. Here's what they have to say about my work."
        />

        {/* Image Carousel - Improved */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
        >
          <div className="relative max-w-2xl mx-auto">
            <div className="relative aspect-[13/6] rounded-3xl overflow-hidden bg-muted/30">
              {reviewImages.map((img, index) => (
                <motion.div
                  key={img}
                  initial={false}
                  animate={{
                    opacity: currentImageIndex === index ? 1 : 0,
                    scale: currentImageIndex === index ? 1 : 0.95,
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={img}
                    alt={`Review screenshot ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-4">
              {reviewImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    currentImageIndex === index
                      ? "bg-gradient-to-r from-emerald-700 to-teal-500 w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50 w-3"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="space-y-8">
          {reviewGroups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${group.iconClass}`}>
                  <group.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{group.title}</h3>
              </div>

              <div className="phone-swipe md:grid md:grid-cols-3 md:gap-6">
                {group.reviews.map((review, index) => (
                  <motion.figure
                    key={review.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex flex-col rounded-2xl border border-border bg-card dark:bg-white/[0.03] p-6 transition-colors duration-300 hover:border-brand/40"
                  >
                    <div className="flex gap-0.5 mb-4" role="img" aria-label={`${review.rating} out of 5 stars`}>
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="flex-1 text-base text-foreground leading-relaxed">{review.review}</blockquote>
                    <figcaption className="mt-5 text-sm font-bold text-foreground">
                      {review.name}
                      {review.country && <span className="font-medium text-muted-foreground">, {review.country}</span>}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
