import { ADDRESS, PHONE } from '../data/site.ts'

const Footer = () => (
  <footer className="bg-night text-sm text-white/50">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="font-serif text-2xl text-gold">LB Motel</p>
        <p className="mt-2">선산에서의 편안한 하룻밤</p>
      </div>
      <dl className="grid gap-x-8 gap-y-1.5 sm:grid-cols-[auto_1fr]">
        <dt className="text-white/30">상호</dt>
        <dd>엘비모텔</dd>
        <dt className="text-white/30">대표</dt>
        <dd>이정한</dd>
        <dt className="text-white/30">소재지</dt>
        <dd>{ADDRESS}</dd>
        <dt className="text-white/30">사업자등록번호</dt>
        <dd>514-13-40272</dd>
        <dt className="text-white/30">업종</dt>
        <dd>숙박업</dd>
        <dt className="text-white/30">문의</dt>
        <dd>
          <a href={`tel:${PHONE}`} className="hover:text-white">
            {PHONE}
          </a>
        </dd>
      </dl>
    </div>
  </footer>
)

export default Footer
