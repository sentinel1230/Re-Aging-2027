import styles from './booking.module.css'

function Booking() {
    return (
        <div className={styles.bookingPage}>
            <div className={styles.titleWrapper}>
                <h1>Reservation & Payment</h1>
                <h2>Бронирование и оплата</h2>
            </div>

            <div className={styles.textWrapper}>
                <p>Участие в Re-Aging Winter Experience возможно исключительно по личному приглашению.</p>
                <p>Количество участников ограничено семью гостями. <br />
                    Места резервируются в порядке поступления оплаты.</p>

            </div>

            <div className={styles.costInfo}>
                <p className={styles.price}>2’190&nbsp;CHF</p>
                <p>Стоимость участия за одного гостя</p>
            </div>

            <section className={styles.bankDetails}>
                <h2>Bank Details</h2>

                <div className={styles.group}>
                    <p>Получатель: bellobene AG</p>
                    <p>Baarerstrasse 99 · 6300 Zug · Switzerland</p>
                </div>

                <div className={styles.group}>
                    <p>Банк: Graubündner Kantonalbank</p>
                    <p>IBAN: CH32 0077 4010 5215 1810 1</p>
                    <p>BIC / SWIFT: GRKBCH2270A</p>
                    <p>Валюта платежа: CHF</p>
                </div>

                <div className={styles.group}>
                    <p>Назначение платежа:</p>
                    <p>Re-Aging Private Edition 2027 — имя и фамилия участника.</p>
                </div>
            </section>

            <p className={styles.lastWords}>The Art of Renewal.</p>

            <div className={styles.addInfo}>
                <p>® – Re-Aging® is a registered trademark in the European Union.</p>
                <p>EUIPO Registration No. 019040498</p>
                <p>© 2027 bellobene AG · Switzerland</p>
            </div>
        </div>
    )
}

export default Booking