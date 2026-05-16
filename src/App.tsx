import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import KeyPeople from './pages/KeyPeople'
import KeyDates from './pages/KeyDates'
import Governance from './pages/Governance'
import Parishes from './pages/Parishes'
import MapView from './pages/MapView'
import OnlineWorship from './pages/OnlineWorship'
import Resources from './pages/Resources'
import Newsletters from './pages/Newsletters'
import VideoReflections from './pages/VideoReflections'
import ChildrenYouthFamilies from './pages/ChildrenYouthFamilies'
import CreationCare from './pages/CreationCare'
import SocialMedia from './pages/SocialMedia'
import Gatherings from './pages/Gatherings'
import Reports from './pages/Reports'
import SeasonalPage from './pages/SeasonalPage'
import Grants from './pages/Grants'
import GrantDetail from './pages/GrantDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/key-people" element={<KeyPeople />} />
          <Route path="/key-dates" element={<KeyDates />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/parishes" element={<Parishes />} />
          <Route path="/map-view" element={<MapView />} />
          <Route path="/online-worship" element={<OnlineWorship />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/newsletters" element={<Newsletters />} />
          <Route path="/video-reflections" element={<VideoReflections />} />
          <Route path="/children-youth-families" element={<ChildrenYouthFamilies />} />
          <Route path="/creation-care" element={<CreationCare />} />
          <Route path="/social-media" element={<SocialMedia />} />
          <Route path="/gatherings" element={<Gatherings />} />
          <Route path="/special-services" element={<Gatherings />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/lent" element={<SeasonalPage />} />
          <Route path="/advent" element={<SeasonalPage />} />
          <Route path="/matariki" element={<SeasonalPage />} />
          <Route path="/grants" element={<Grants />} />
          <Route path="/presbytery-grants" element={<GrantDetail />} />
          <Route path="/alpine-mission-fund" element={<GrantDetail />} />
          <Route path="/have-a-go-fund" element={<GrantDetail />} />
          <Route path="/andrew-norton-scholarship" element={<GrantDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
