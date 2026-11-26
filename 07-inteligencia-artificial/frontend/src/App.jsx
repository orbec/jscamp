import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

const Search = lazy(() => import('./pages/Search.jsx'))
const Home = lazy(() => import('./pages/Home.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const JobDetail = lazy(() => import('./pages/JobDetail.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))

function App () {
  return (
    <>
      <Header />
      <Suspense fallback={<p>Cargando pagina...</p>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/search' element={<Search />} />
          <Route path='/jobs/:id' element={<JobDetail />}></Route>;
          <Route
            path='/profile'
            element={
              <ProtectedRoute redirectTo='/'>
                <Profile />
              </ProtectedRoute>
            }
          ></Route>
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App
