import Reveal from './Reveal.tsx'

interface PageHeaderProps {
  eyebrow: string
  title: string
  description?: string
}

const PageHeader = ({ eyebrow, title, description }: PageHeaderProps) => (
  <Reveal className="mx-auto max-w-5xl px-6 pt-36 pb-12 lg:pt-44 lg:pb-16">
    <p className="text-sm font-semibold tracking-[0.2em] text-brass uppercase">{eyebrow}</p>
    <h1 className="mt-3 text-4xl font-bold tracking-tight lg:text-6xl">{title}</h1>
    {description && <p className="mt-5 max-w-xl text-lg text-muted">{description}</p>}
  </Reveal>
)

export default PageHeader
