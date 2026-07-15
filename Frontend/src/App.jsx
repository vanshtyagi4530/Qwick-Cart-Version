import UserRoutes from './routes/UserRoutes'
import AdminRoutes from './routes/AdminRoutes'
import { checkAuth } from './features/auth.slice'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/common/ScrollToTop'
import ProfileRoutes from './routes/ProfileRoutes'

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  return (
    <div>
      <ToastContainer />
      <ScrollToTop/>
      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/*" element={<UserRoutes />} />
        <Route path="/user/*" element={<ProfileRoutes />} />
      </Routes>
    </div>
  )
}

export default App
