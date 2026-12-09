import './App.css'

import PageLayout from './pages/pageLayout'

import FirstPage from './pages/first-page/firstPage'
import SecondPage from './pages/second-page/secondPage'
import ThirdPage from './pages/thrid-page/thridPage'
import FourthPage from './pages/fourth-page/fourthPage'
import FifthPage from './pages/fifth-page/fifthPage'

const pages = [
  { Component: FirstPage, footerText: '' },
  { Component: SecondPage, footerText: 'The beginning of a new journey.' },
  { Component: ThirdPage, footerText: 'The art of living well.' },
  { Component: FourthPage, footerText: 'Renew your mind, nourish your body, live beyond your age.' },
  { Component: FifthPage, footerText: 'Your age is a number. Your potential is limitless.' },
]

function App() {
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
