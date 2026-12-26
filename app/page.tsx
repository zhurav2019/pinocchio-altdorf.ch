import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { WhyPinocchio } from '@/components/why-pinocchio'
import { Sortiment } from '@/components/sortiment'

import { UeberUns } from '@/components/ueber-uns'
import { Kontakt } from '@/components/kontakt'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <>
      <Navigation />

      <main>
        <Hero />
        <WhyPinocchio />
        <Sortiment />

        <UeberUns />
        <FAQ />
        <Kontakt />
      </main>

      <Footer />
    </>
  )
}
