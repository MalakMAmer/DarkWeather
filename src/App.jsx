import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Nav from './components/Nav'
import {Routes, Route , useLocation} from 'react-router-dom'
import SignUP from './pages/SignUP'
import Contact from './pages/Contact'
import Download from './pages/Download'

import { AnimatePresence } from "framer-motion";
import PageWrapTrans from './components/PageWrapTrans'
import CopyRights from './pages/CopyRights'


function App() {
  const location = useLocation();

  return (
      <AnimatePresence mode="wait"> 
        <Routes location={location} 
          key={location.pathname}>

          <Route  path="/" element={
            <PageWrapTrans>
            <Home />
            </PageWrapTrans>
          } />
          <Route path="/signup" element={
            <PageWrapTrans>
              <SignUP />
            </PageWrapTrans>
          } />
          <Route path="/download" element={
            <PageWrapTrans>
              <Download />
            </PageWrapTrans>
          } />
          <Route path="/contact" element={
            <PageWrapTrans>
              <Contact />
            </PageWrapTrans>
            } />
          <Route path="/copyrights" element={
            <PageWrapTrans>
              <CopyRights />
            </PageWrapTrans>
            } />
          <Route path="*" element={
            <PageWrapTrans>
              <NotFound />
            </PageWrapTrans>
            } />

        </Routes>

      </AnimatePresence>
  )
}

export default App
