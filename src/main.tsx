import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// 빌드 결과물은 라우트별로 prerender된 HTML이라 hydrate, dev 서버는 빈 root라 render
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
