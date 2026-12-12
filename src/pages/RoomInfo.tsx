import PageHeader from '../components/PageHeader.tsx'
import Reveal from '../components/Reveal.tsx'
import RoomInfoCard from '../components/RoomInfoCard.tsx'
import { rooms } from '../data/site.ts'

const RoomInfo = () => (
  <>
    <PageHeader eyebrow="Rooms" title="LB의 객실 정보" description="모든 객실에 헤밍웨이 매트리스와 스마트 TV가 준비되어 있습니다." />
    <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-32 md:grid-cols-2">
      {rooms.map((room, i) => (
        <Reveal key={room.name} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : ''}>
          <RoomInfoCard {...room} />
        </Reveal>
      ))}
    </section>
  </>
)

export default RoomInfo
