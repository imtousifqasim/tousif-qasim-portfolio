import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EnhancedFooter } from "@/components/EnhancedFooter"
import { SubpageHeader } from "@/components/SubpageHeader"
import { PROFILE_IMAGE, servicePageData } from "@/lib/seo"
import { serviceDetails } from "@/lib/service-details"
import { getServicePage, servicePages } from "@/lib/services"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug)
  if (!page) return {}
  const path = `/services/${page.slug}`
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: path,
      siteName: "Tousif Qasim",
      images: [{ url: PROFILE_IMAGE, width: 640, height: 724, alt: "Tousif Qasim" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [PROFILE_IMAGE],
      creator: "@tousifqasim",
    },
  }
}

const container = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
const heading = "text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
const card = "rounded-[2rem] border border-border bg-card dark:bg-white/[0.03]"

export default async function ServicePage({ params }: Props) {
  const page = getServicePage((await params).slug)
  if (!page) notFound()

  const more = serviceDetails[page.slug]
  const faqs = [...page.faqs, ...more.faqs]
  const whatsapp = `https://wa.me/923286477314?text=${encodeURIComponent(`Hi Tousif! I'm interested in ${page.name}.`)}`
  const related = page.related.flatMap((slug) => getServicePage(slug) ?? [])

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicePageData(page)).replace(/</g, "\\u003c") }}
      />
      <SubpageHeader />

      <main>
        <section className="pt-32 pb-12 md:pt-36 md:pb-14">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-brand">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li><Link href="/#services" className="hover:text-brand">Services</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li aria-current="page" className="text-foreground">{page.name}</li>
              </ol>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.1]">
              {page.heading}{" "}
              <span className="block text-brand">{page.highlighted}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">{page.intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 rounded-2xl bg-[#00674b] hover:bg-[#00523b] text-white text-base font-bold" asChild>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-2xl text-base font-bold" asChild>
                <Link href="/#contact">Use the contact form</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="pb-12 md:pb-14">
          <div className={container}>
            <h2 className={heading}>{more.answer.question}</h2>
            <p className="mt-5 max-w-3xl text-lg text-muted-foreground leading-relaxed">{more.answer.text}</p>
          </div>
        </section>

        <section className="py-12 md:py-14 bg-muted/20">
          <div className={container}>
            <h2 className={heading}>What I can do for you</h2>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-7">
              {page.includes.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12 md:py-14">
          <div className={`${container} grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14 items-start`}>
            <div>
              <h2 className={heading}>{page.detail.title}</h2>
              <div className="mt-5 space-y-4 text-lg text-muted-foreground leading-relaxed">
                {page.detail.paragraphs.map((text) => <p key={text}>{text}</p>)}
              </div>
            </div>
            <div className={`${card} p-6 sm:p-8`}>
              <h2 className="text-xl font-extrabold text-foreground">What to have ready</h2>
              <ul className="mt-4 space-y-3">
                {page.prepare.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {page.proof && (
          <section className="py-12 md:py-14 bg-muted/20">
            <div className={container}>
              <h2 className={heading}>{page.proof.title}</h2>
              <div className={`mt-8 grid md:grid-cols-2 gap-6 ${page.proof.items.length > 2 ? "lg:grid-cols-3" : ""}`}>
                {page.proof.items.map((item) => (
                  <article key={item.name} className={`${card} flex flex-col overflow-hidden`}>
                    {item.image && (
                      <div className="relative aspect-[16/10] border-b border-border">
                        <Image
                          src={item.image}
                          alt={`${item.name} website`}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-foreground">{item.name}</h3>
                    <p className="mt-2 mb-5 flex-1 text-muted-foreground leading-relaxed">{item.text}</p>
                    <a href={item.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline underline-offset-4">
                      {item.url.replace("https://", "")}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-12 md:py-14">
          <div className={container}>
            <h2 className={heading}>Is this right for you?</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-lg font-bold text-foreground">A good fit</h3>
                <ul className="mt-4 space-y-3">
                  {more.fit.good.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Something else may suit you better</h3>
                <ul className="mt-4 space-y-3">
                  {more.fit.other.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-14 bg-muted/20">
          <div className={container}>
            <h2 className={heading}>Problems I can help with</h2>
            <dl className="mt-6 divide-y divide-border">
              {more.problems.map((item) => (
                <div key={item.problem} className="grid md:grid-cols-[1fr_1.8fr] gap-x-10 gap-y-1.5 py-5">
                  <dt className="text-lg font-bold text-foreground">{item.problem}</dt>
                  <dd className="text-muted-foreground leading-relaxed">{item.help}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-12 md:py-14">
          <div className={container}>
            <h2 className={heading}>{more.comparison.title}</h2>
            <div className={`${card} mt-8 overflow-x-auto`} tabIndex={0} role="region" aria-label={more.comparison.title}>
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="border-b border-border">
                    {more.comparison.columns.map((column, index) => (
                      index === 0
                        ? <td key="corner" className="p-4 sm:px-6" />
                        : <th key={column} scope="col" className="p-4 sm:px-6 font-bold text-foreground">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {more.comparison.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row" className="p-4 sm:px-6 align-top font-bold text-foreground">{label}</th>
                      {cells.map((cell, index) => (
                        <td key={index} className="p-4 sm:px-6 align-top text-muted-foreground">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">{more.comparison.note}</p>
          </div>
        </section>

        <section className="py-12 md:py-14 bg-muted/20">
          <div className={container}>
            <h2 className={heading}>How the work goes</h2>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {more.steps.map((step, index) => (
                <li key={step.title}>
                  <h3 className="text-lg font-bold text-foreground">
                    <span className="text-brand">{index + 1}.</span> {step.title}
                  </h3>
                  <p className="mt-1.5 text-muted-foreground leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12 md:py-14">
          <div className={`${container} grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start`}>
            <div>
              <h2 className={heading}>Price</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{page.price}</p>
              <Link href="/#pricing" className="mt-4 inline-flex items-center gap-1 font-bold text-brand hover:underline underline-offset-4">
                See website packages <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h2 className={heading}>Common questions</h2>
              <dl className="mt-5 divide-y divide-border">
                {faqs.map((faq) => (
                  <div key={faq.question} className="py-5 first:pt-0">
                    <dt className="text-lg font-bold text-foreground">{faq.question}</dt>
                    <dd className="mt-1.5 text-muted-foreground leading-relaxed">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-14 bg-muted/20">
          <div className={`${container} flex flex-col sm:flex-row gap-6 sm:gap-8 sm:items-center`}>
            <Image src={PROFILE_IMAGE} alt="Tousif Qasim" width={128} height={128} className="h-28 w-28 shrink-0 rounded-[2rem] bg-brand/10 object-cover object-top" />
            <div>
              <h2 className={heading}>Who you will work with</h2>
              <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">
                I am Tousif Qasim, a web developer in Lahore. I own the hosting companies DigiX and CloudX Host, and I am IT Director at Ghais Jhuggi Taleem Foundation. Before that I was Manager at AZ Software House.
              </p>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-bold text-brand">
                <Link href="/#experience" className="hover:underline underline-offset-4">See my work experience</Link>
                <a href="https://www.linkedin.com/in/itxtousifahmad" target="_blank" rel="noopener" className="hover:underline underline-offset-4">LinkedIn</a>
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-14">
          <div className={container}>
            <h2 className={heading}>Related services</h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className={`${card} group flex items-center justify-between gap-4 p-6 hover:border-brand/40 transition-colors`}>
                  <span className="text-lg font-bold text-foreground group-hover:text-brand transition-colors">{item.name}</span>
                  <ChevronRight className="h-5 w-5 text-brand" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <EnhancedFooter />
    </div>
  )
}
