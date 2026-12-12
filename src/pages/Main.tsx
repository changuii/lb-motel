import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import Reveal from '../components/Reveal.tsx'
import RoomInfoCard from '../components/RoomInfoCard.tsx'
import { ADDRESS, PHONE, rooms } from '../data/site.ts'

const heroCopies = ['당신의 여행을 LB가 응원합니다.', '스마트 TV, 넷플릭스 제공', '세탁실 세탁기 및 건조기 완비', '선산 최고의 휴식 숙소', '넓은 주차장 완비']

const highlights = [
  { title: '헤밍웨이 매트리스', body: '전 객실 동일한 프리미엄 매트리스', image: '/hemingway.webp' },
  { title: '넷플릭스', body: '스마트 TV로 바로 시청', image: '/standard-room.webp' },
  { title: '세탁기 · 건조기', body: '세제까지 준비된 세탁실', image: '/washing.webp' },
  { title: '30대 이상 주차', body: '넓은 전용 주차장', image: '/back-parking.webp' },
]

const ease = [0.22, 1, 0.36, 1] as const

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % heroCopies.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-night">
      <motion.video
        style={{ scale: videoScale }}
        className="absolute inset-0 size-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/front.webp"
      >
        <source src="/background5.mp4" type="video/mp4" />
      </motion.video>
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/40 to-night/80" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          className="text-sm font-semibold tracking-[0.3em] text-gold uppercase"
        >
          Gumi · Seonsan
        </motion.p>
        <h1 className="mt-5 grid min-h-[2.6em] place-items-center text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-7xl">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
              transition={{ duration: 0.8, ease }}
            >
              {heroCopies[index]}
            </motion.span>
          </AnimatePresence>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <a href={`tel:${PHONE}`} className="rounded-full bg-gold px-7 py-3.5 font-semibold text-night transition hover:bg-white">
            전화로 예약하기
          </a>
          <Link to="/directions" className="rounded-full border border-white/40 px-7 py-3.5 font-semibold backdrop-blur transition hover:bg-white/10">
            오시는 길
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-white/60"
      >
        SCROLL
      </motion.div>
    </section>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

// 스크롤에 맞춰 단어가 하나씩 밝아지는 문장
function Statement() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = '선산에서 보내는 하룻밤, 집보다 편안하게. 깨끗한 객실과 좋은 매트리스, 필요한 건 모두 준비했습니다.'.split(' ')

  return (
    <section className="mx-auto max-w-5xl px-6 py-32 lg:py-48">
      <div ref={ref}>
        <p className="text-3xl leading-snug font-bold tracking-tight sm:text-4xl lg:text-6xl lg:leading-tight">
          {words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.2em] text-brass uppercase">Amenities</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-5xl">머무는 동안 불편함 없이</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="group overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_-16px_rgba(43,36,32,0.25)]">
              <div className="aspect-square overflow-hidden bg-sand">
                <img src={item.image} alt={item.title} loading="lazy" className="size-full object-cover transition duration-700 ease-out-expo group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-muted">{item.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <Link to="/services" className="font-semibold text-brass hover:underline">
          모든 서비스 보기 →
        </Link>
      </Reveal>
    </section>
  )
}

// 세로 스크롤을 가로 이동으로 바꿔 객실을 넘겨 본다
function RoomsScroller() {
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.1, 0.9], [0, -distance])

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section ref={ref} className="relative bg-night text-white" style={{ height: `${rooms.length * 70}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">Rooms</p>
          <div className="mt-3 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">취향대로 고르는 객실</h2>
            <Link to="/rooms" className="shrink-0 font-semibold text-gold hover:underline">
              전체 보기 →
            </Link>
          </div>
        </div>
        <motion.div ref={trackRef} style={{ x }} className="mt-10 flex w-max gap-5 px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {rooms.map((room) => (
            <div key={room.name} className="w-[80vw] max-w-[640px] shrink-0">
              <RoomInfoCard {...room} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <Reveal className="overflow-hidden rounded-[2rem] bg-sand">
        <div className="grid lg:grid-cols-2">
          <img src="/front.webp" alt="LB 모텔 외관" loading="lazy" className="aspect-[4/3] size-full object-cover lg:aspect-auto" />
          <div className="flex flex-col justify-center p-8 lg:p-14">
            <p className="text-sm font-semibold tracking-[0.2em] text-brass uppercase">Location</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-4xl">선산터미널에서 걸어서 5분</h2>
            <p className="mt-4 text-muted">{ADDRESS}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/directions" className="rounded-full bg-night px-6 py-3 font-semibold text-white transition hover:bg-brass">
                오시는 길 보기
              </Link>
              <a href={`tel:${PHONE}`} className="rounded-full border border-ink/20 px-6 py-3 font-semibold transition hover:bg-white">
                {PHONE}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const Main = () => (
  <>
    <Hero />
    <Statement />
    <Highlights />
    <RoomsScroller />
    <Location />
  </>
)

export default Main
