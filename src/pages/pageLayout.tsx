import type { ReactNode } from "react"
import './pageLayout.css'
import logo from '../../public/favicon.svg'

type PageLayoutProps = {
    children: ReactNode
    footerText: string
    currentPage: number
    totalPages: number
    onPrev: () => void
    onNext: () => void
}

function PageLayout({ children, footerText, currentPage, totalPages, onPrev, onNext }: PageLayoutProps) {
    return (
        <div className="page-container">
            <header className="header">
                <span className="header-title">RE-AGING · PRIVATE EDITION 2027</span>

                <div className="logo-wrapper">
                    <div className="header-line" />
                    <img className="logo" src={logo} alt="Логотип" />
                    <div className="header-line" />
                </div>
            </header>
            <main>
                {children}
            </main>

            <footer className="footer">
                {currentPage === 1 ? '' : <div className="footerTitle">
                    <div className="footer-line" />
                    <span className="special-text">{footerText}</span>
                    <div className="footer-line" />
                </div>}


                <div className="footerBtnWrapper">
                    <button onClick={onPrev} disabled={currentPage === 1}>prev</button>
                    <span>{currentPage} / {totalPages}</span>
                    <button onClick={onNext} disabled={currentPage === totalPages}>next</button>
                </div>
            </footer>
        </div>
    )
}

export default PageLayout