import { Route, Routes } from 'react-router'
import Main from '../pages/Main.tsx'
import Directions from '../pages/Directions.tsx'
import Services from '../pages/Services.tsx'
import Reservation from '../pages/Reservation.tsx'
import RoomInfo from '../pages/RoomInfo.tsx'
import NotFound from '../pages/NotFound.tsx'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Main />} />
    <Route path="/directions" element={<Directions />} />
    <Route path="/services" element={<Services />} />
    <Route path="/reservation" element={<Reservation />} />
    <Route path="/rooms" element={<RoomInfo />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default AppRoutes
