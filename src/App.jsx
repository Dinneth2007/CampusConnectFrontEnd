/* eslint-disable no-unused-vars */

import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Nav from './components/Navbar'
import HomePage from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage' 
import { NavBar } from './components/NavBar'

import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import {PostList} from './pages/PostList'
import MyProfile from './pages/MyProfile'
import { DiscoverPage } from './pages/DiscoverPage'
function App() {
  const client= new QueryClient();
  

  return (
    <>
    <QueryClientProvider client={client}>
      <Router>
       <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage  />} />
          <Route path="/projects" element={<ProjectsPage   />} />
          <Route path="/post" element={<PostList />} />
          <Route path="/profile" element={<MyProfile/>} />
          <Route path="/discover" element={<DiscoverPage />} />
          </Routes>
      </Router>
      </QueryClientProvider>
    </>
  )
}

export default App
