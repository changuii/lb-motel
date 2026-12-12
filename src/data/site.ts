// 사이트 전역 정보: SEO 메타, prerender, 화면이 모두 이 값을 쓴다.
export const SITE_URL = 'https://lb-motel.vercel.app'
export const SITE_NAME = 'LB 모텔'
export const PHONE = '010-8508-3693'
export const ADDRESS = '경상북도 구미시 선산읍 남문로 29-5'
export const NAVER_DIRECTIONS_URL =
  'https://map.naver.com/p/directions/14285722.0920807,4318284.8076659,%EA%B5%AC%EB%AF%B8%EC%97%AD%20%EA%B2%BD%EB%B6%80%EC%84%A0,11636508,PLACE_POI/14282407.16274866,4333765.773295734,%EC%97%98%EB%B9%84%EB%AA%A8%ED%85%94,15529639,PLACE_POI/-/car?c=11.00,0,0,0,dh'

export interface PageMeta {
  title: string
  description: string
}

export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'LB 모텔 | 구미 선산 숙소 · 엘비모텔',
    description:
      '경북 구미시 선산읍 LB 모텔(엘비모텔). 헤밍웨이 매트리스, 넷플릭스, 스파·안마의자 객실, 세탁기·건조기, 30대 이상 주차. 선산터미널 도보 5분.',
  },
  '/rooms': {
    title: '객실 안내 | LB 모텔 구미 선산',
    description: 'LB 모텔 객실 안내. 스탠다드, 특실(안마의자), 스파, 온돌, 트윈 객실을 사진으로 확인하세요.',
  },
  '/services': {
    title: '편의 서비스 | LB 모텔 구미 선산',
    description: '헤밍웨이 매트리스, 넷플릭스, 안마의자, 스파, 세탁기·건조기, 넓은 주차장까지. LB 모텔의 편의 서비스.',
  },
  '/directions': {
    title: '오시는 길 | LB 모텔 구미 선산',
    description: `${ADDRESS}. 구미역 170번, 구미시외버스터미널 171번 버스로 선산터미널 하차 후 도보 5분.`,
  },
  '/reservation': {
    title: '예약 문의 | LB 모텔 구미 선산',
    description: `LB 모텔 객실 예약은 전화(${PHONE})로 문의해 주세요.`,
  },
}

export const navItems = [
  { to: '/directions', label: '오시는 길' },
  { to: '/services', label: '제공 서비스' },
  { to: '/rooms', label: '객실 정보' },
  { to: '/reservation', label: '예약' },
]

export interface Room {
  name: string
  image: string
  summary: string
}

export const rooms: Room[] = [
  { name: '스탠다드', image: '/standard-room.webp', summary: '깔끔하고 아늑한 기본 객실' },
  { name: '특실', image: '/special-room.webp', summary: '안마의자가 있는 넓은 객실' },
  { name: '스파', image: '/spa.webp', summary: '객실 안에서 즐기는 스파' },
  { name: '온돌', image: '/ondol-room.webp', summary: '따뜻한 바닥 난방의 좌식 객실' },
  { name: '트윈', image: '/twin-room.webp', summary: '침대 두 개, 일행과 함께' },
]

export interface Service {
  title: string
  descriptions: string[]
  image: string
  // 포스터·로고 이미지는 잘리지 않게 contain
  contain?: boolean
}

export const services: Service[] = [
  { title: '헤밍웨이 매트리스', descriptions: ['전 객실에 헤밍웨이 매트리스를 도입해 편안한 잠자리를 제공합니다.'], image: '/hemingway.webp', contain: true },
  { title: '넷플릭스 제공', descriptions: ['스마트 TV로 넷플릭스를 시청하실 수 있습니다.'], image: '/netflix.png', contain: true },
  { title: '안마의자 (특실)', descriptions: ['특실에 안마의자를 도입해 편안한 휴식을 제공합니다.'], image: '/massage-chair.webp' },
  { title: '스파 (스파객실)', descriptions: ['스파를 통해 편안한 휴식을 제공합니다.'], image: '/spa.webp' },
  { title: '넓은 주차장', descriptions: ['30대 이상 주차할 수 있는 넓은 주차장으로 부족함이 없습니다.'], image: '/back-parking.webp' },
  { title: '세탁기 제공', descriptions: ['세탁기를 편리하게 이용하실 수 있습니다.', '세제도 제공하고 있습니다.'], image: '/washing.webp' },
  { title: '건조기 제공', descriptions: ['세탁하신 옷을 빠르게 건조시킬 건조기를 제공합니다.'], image: '/dryer.webp' },
]
