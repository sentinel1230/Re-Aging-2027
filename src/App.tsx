import './App.css'

import PageLayout from './pages/pageLayout'

import FirstPage from './pages/first-page/firstPage'
import SecondPage from './pages/second-page/secondPage'
import ThirdPage from './pages/thrid-page/thridPage'
import FourthPage from './pages/fourth-page/fourthPage'
import FifthPage from './pages/fifth-page/fifthPage'

import { useState } from 'react'

const pages = [
  { Component: FirstPage, footerText: '' },
  { Component: SecondPage, footerText: 'The beginning of a new journey.' },
  { Component: ThirdPage, footerText: 'The art of living well.' },
  { Component: FourthPage, footerText: 'Renew your mind, nourish your body, live beyond your age.' },
  { Component: FifthPage, footerText: 'Your age is a number. Your potential is limitless.' },
]

function App() {

  const [index, setIndex] = useState(0)

  const goPrev = () => setIndex(i => Math.max(i - 1, 0))
  const goNext = () => setIndex(i => Math.min(i + 1, pages.length - 1))

  const { Component, footerText } = pages[index]

  return (
    <PageLayout
      footerText={footerText}
      currentPage={index + 1}
      totalPages={pages.length}
      onPrev={goPrev}
      onNext={goNext}
    >
      <Component />
    </PageLayout>
  )
}

export default App
