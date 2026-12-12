import type { Service } from '../data/site.ts'

export type CardProps = Service

const Card = ({ title, descriptions, image, contain }: CardProps) => (
  <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(43,36,32,0.06),0_12px_40px_-12px_rgba(43,36,32,0.18)]">
    <div className={`aspect-[4/3] overflow-hidden ${contain ? 'bg-night' : 'bg-sand'}`}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        className={`size-full transition duration-700 ease-out-expo group-hover:scale-105 ${contain ? 'object-contain p-6' : 'object-cover'}`}
      />
    </div>
    <div className="p-6 lg:p-7">
      <h3 className="text-xl font-bold">{title}</h3>
      {descriptions.map((description) => (
        <p key={description} className="mt-2 leading-relaxed text-muted">
          {description}
        </p>
      ))}
    </div>
  </article>
)

export default Card
