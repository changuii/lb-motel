import { useEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader.tsx'
import Reveal from '../components/Reveal.tsx'
import { ADDRESS, NAVER_DIRECTIONS_URL } from '../data/site.ts'

const MAP_SCRIPT = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpClientId=ljgo62usxb'
const POSITION = { lat: 36.24051, lng: 128.301045 }

// 지도 스크립트는 이 페이지에서만 한 번 로드
let mapsLoader: Promise<void> | undefined
const loadNaverMaps = () =>
  (mapsLoader ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = MAP_SCRIPT
    script.onload = () => resolve()
    script.onerror = () => {
      mapsLoader = undefined
      reject(new Error('네이버 지도 로드 실패'))
    }
    document.head.append(script)
  }))

const routes = [
  { from: '구미역', how: '170번 버스 → 선산터미널 하차, 도보 5분' },
  { from: '구미시외버스터미널', how: '171번 버스 → 선산터미널 하차, 도보 5분' },
  { from: '정문', how: '선산 우체국을 바라보고 좌측 골목으로 들어오세요' },
]

const Directions = () => {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    loadNaverMaps()
      .then(() => {
        if (cancelled || !mapRef.current) return
        const center = new naver.maps.LatLng(POSITION.lat, POSITION.lng)
        const map = new naver.maps.Map(mapRef.current, { center, zoom: 18 })
        new naver.maps.Marker({ position: center, map })
      })
      .catch((e) => console.error(e))
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <PageHeader eyebrow="Location" title="오시는 길" description={ADDRESS} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="overflow-hidden rounded-[2rem] bg-sand">
          <div ref={mapRef} className="h-[360px] w-full lg:h-full lg:min-h-[480px]" role="img" aria-label="LB 모텔 위치 지도" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col rounded-[2rem] bg-white p-8 shadow-[0_12px_40px_-16px_rgba(43,36,32,0.25)] lg:p-10">
          <ol className="flex-1 space-y-6">
            {routes.map(({ from, how }) => (
              <li key={from}>
                <p className="font-bold">{from}</p>
                <p className="mt-1 text-muted">{how}</p>
              </li>
            ))}
          </ol>
          <a
            href={NAVER_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 rounded-full bg-[#03C75A] px-6 py-4 text-center font-semibold text-white transition hover:brightness-110"
          >
            네이버 지도로 길찾기
          </a>
        </Reveal>
      </section>
    </>
  )
}

export default Directions
