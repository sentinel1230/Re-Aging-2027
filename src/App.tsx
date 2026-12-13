import './App.css'

import PageLayout from './pages/pageLayout'

import FirstPage from './pages/first-page/firstPage'
import SecondPage from './pages/second-page/secondPage'
import ThirdPage from './pages/thrid-page/thridPage'
import FourthPage from './pages/fourth-page/fourthPage'
import FifthPage from './pages/fifth-page/fifthPage'

import { extraPages } from './pages/extraPages'
import { useEffect, useRef, useState } from 'react'

const getRoute = () => window.location.hash.replace(/^#\/?/, '')

const pages = [
  { Component: FirstPage, footerText: '' },
  { Component: SecondPage, footerText: 'The beginning of a new journey.' },
  { Component: ThirdPage, footerText: 'The art of living well.' },
  { Component: FourthPage, footerText: 'Renew your mind, nourish your body, live beyond your age.' },
  { Component: FifthPage, footerText: 'Your age is a number. Your potential is limitless.' },
]

function App() {
  const [route, setRoute] = useState(getRoute)
  const isFirstRender = useRef(true)

  useEffect(() => {
    const onChange = () => { setRoute(getRoute()) }
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return;
    }

    if (route === '') {
      document.getElementById('info')?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [route])

  const extra = extraPages.find(p => p.slug === route)

  if (extra) {
    const Extra = extra.Component
    return (
      <main className="document">
        <PageLayout footerText={extra.footerText}>
          <a className="backLink" href="#/">← Назад</a>
          <Extra />
        </PageLayout>
      </main>
    )
  }

  return (
    <main className="document">
      {pages.map(({ Component, footerText }, i) => (
        <PageLayout key={i} footerText={footerText}>
          <Component />
        </PageLayout>
      ))}
    </main>
  )
}

export default App
