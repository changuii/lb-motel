import PageHeader from '../components/PageHeader.tsx'
import Reveal from '../components/Reveal.tsx'
import { PHONE } from '../data/site.ts'

const Reservation = () => (
  <>
    <PageHeader eyebrow="Reservation" title="객실 예약" description="온라인 예약 서비스는 현재 준비 중입니다. 전화로 편하게 문의해 주세요." />
    <section className="mx-auto max-w-5xl px-6 pb-32">
      <Reveal className="flex flex-col items-start gap-6 rounded-[2rem] bg-night p-10 text-white lg:flex-row lg:items-center lg:justify-between lg:p-14">
        <div>
          <p className="text-white/60">예약 · 문의 전화</p>
          <p className="mt-2 text-4xl font-bold tracking-tight lg:text-5xl">{PHONE}</p>
        </div>
        <a href={`tel:${PHONE}`} className="rounded-full bg-gold px-8 py-4 text-lg font-semibold text-night transition hover:bg-white">
          전화 걸기
        </a>
      </Reveal>
    </section>
  </>
)

export default Reservation
