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
                    <button className="navBtn" onClick={onPrev} disabled={currentPage === 1}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M15 5 L8 12 L15 19" />
                        </svg>
                    </button>
                    <span className="pageCounter">{currentPage} / {totalPages}</span>
                    <button className="navBtn" onClick={onNext} disabled={currentPage === totalPages}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M9 5 L16 12 L9 19" />
                        </svg>
                    </button>
                </div>
            </footer>
        </div>
    )
}

export default PageLayout