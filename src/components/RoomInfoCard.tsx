import type { Room } from '../data/site.ts'

export type RoomInfoProps = Room

const RoomInfoCard = ({ name, image, summary }: RoomInfoProps) => (
  <article className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
    <img
      src={image}
      alt={`${name} 객실`}
      loading="lazy"
      className="size-full object-cover transition duration-1000 ease-out-expo group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-8">
      <h3 className="text-2xl font-bold lg:text-3xl">{name}</h3>
      <p className="mt-1 text-white/75">{summary}</p>
    </div>
  </article>
)

export default RoomInfoCard
