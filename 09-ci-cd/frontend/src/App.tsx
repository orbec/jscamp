import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

const Search = lazy(() => import('./pages/Search'))
const Home = lazy(() => import('./pages/Home'))
const NotFound = lazy(() => import('./pages/NotFound'))
const JobDetail = lazy(() => import('./pages/JobDetail'))
const Profile = lazy(() => import('./pages/Profile'))

function App () {
  return (
    <>
      <Header />
      <Suspense fallback={<p>Cargando pagina...</p>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/search' element={<Search />} />
          <Route path='/jobs/:id' element={<JobDetail />} />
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
