import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './layout'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="service" element={<Placeholder title="Service Content" />} />
        <Route path="portfolio" element={<Placeholder title="Portfolio Content" />} />
        <Route path="about" element={<Placeholder title="About Us Content" />} />
        <Route path="resource" element={<Placeholder title="Resource Content" />} />
        <Route path="blog" element={<Placeholder title="Blog Content" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
