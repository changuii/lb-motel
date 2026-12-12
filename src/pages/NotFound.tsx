import { Link } from 'react-router'

const NotFound = () => (
  <section className="mx-auto flex min-h-[70svh] max-w-5xl flex-col items-start justify-center px-6 pt-24">
    <p className="font-serif text-7xl text-gold">404</p>
    <h1 className="mt-4 text-3xl font-bold">페이지를 찾을 수 없습니다</h1>
    <Link to="/" className="mt-8 rounded-full bg-night px-6 py-3 font-semibold text-white transition hover:bg-brass">
      홈으로 가기
    </Link>
  </section>
)

export default NotFound
