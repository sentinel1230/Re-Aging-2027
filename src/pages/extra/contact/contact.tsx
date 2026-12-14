import styles from './contact.module.css'

function Contact() {
    return (
        <div className={styles.contactPage}>
            <div className={styles.titleWrapper}>
                <h1>Contact & Communication</h1>
                <h2>Контакты и общение</h2>
            </div>

            <div className={styles.content}>
                <div className={styles.personal}>
                    <h2>Tanja Sieger</h2>

                    <div className={styles.mediaGroup}>
                        <div className={styles.email}>
                            <h4>E-mail</h4>
                            <span>tanja.sieger@re-aging.ch</span>
                        </div>

                        <div className={styles.whatsApp}>
                            <h4>WhatsApp</h4>
                            <span>+49 170 7777579</span>
                        </div>
                    </div>

                </div>
            </div>

            <div className={styles.media}>
                <h2>WhatsApp Group</h2>

                <span>Для участников Re-Aging Winter Edition Experience</span>
                <span>будет создана группа WhatsApp для общения,</span>
                <span>вопросов и совместной подготовки.</span>
            </div>

            <div className={styles.lastWords}>
                <span>The Art of Renewal.</span>
            </div>

            <div className={styles.addInfo}>
                <span>S - Re-Aging® is a registered trademark in the European Union.</span>
                <span>EUIPO Registration No. 019040498</span>
                <span>© 2027 bellobene AG · Switzerland</span>
            </div>
        </div>
    )
}

export default Contact 