import { Routes, Route, NavLink } from 'react-router-dom'
import NewPostPage from './pages/NewPostPage.jsx'
import FindQuestionPage from './pages/FindQuestionPage.jsx'
import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<FindQuestionPage />} />
          <Route path="/new" element={<NewPostPage />} />
        </Routes>
      </div>
    </>
  )
}
