import type { ReactNode } from "react"
import './pageLayout.css'
import logo from '../../public/favicon.svg'

type PageLayoutProps = {
    children: ReactNode
    footerText?: string
}

function PageLayout({ children, footerText }: PageLayoutProps) {
    return (
        <article className="page-container">
            <header className="header">
                <span className="header-title">RE-AGING · PRIVATE EDITION 2027</span>
                <div className="logo-wrapper">
                    <div className="header-line" />
                    <img className="logo" src={logo} alt="logo" />
                    <div className="header-line" />
                </div>
            </header>

            <div className="page-content">
                {children}
            </div>

            {footerText && (
                <footer className="footer">
                    <div className="footerTitle">
                        <div className="footer-line" />
                        <span>{footerText}</span>
                        <div className="footer-line" />
                    </div>
                </footer>
            )}
        </article>
    )
}

export default PageLayout