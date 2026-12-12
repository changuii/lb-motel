import Card from '../components/Card.tsx'
import PageHeader from '../components/PageHeader.tsx'
import Reveal from '../components/Reveal.tsx'
import { services } from '../data/site.ts'

const Services = () => (
  <>
    <PageHeader eyebrow="Services" title="LB의 제공 서비스" description="편안한 잠자리부터 세탁, 주차까지. 머무는 동안 필요한 것을 준비했습니다." />
    <Reveal className="mx-auto max-w-6xl px-6">
      <img src="/front.webp" alt="LB 모텔 외관" className="aspect-[21/9] w-full rounded-[2rem] object-cover" />
    </Reveal>
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:grid-cols-2 lg:grid-cols-3 lg:pb-32">
      {services.map((service, i) => (
        <Reveal key={service.title} delay={(i % 3) * 0.1}>
          <Card {...service} />
        </Reveal>
      ))}
    </section>
  </>
)

export default Services
