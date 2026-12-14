import styles from './fiveDays.module.css'

function FiveDays() {
    return (
        <div className={styles.fiveDaysPage}>
            <div className={styles.titleWrapper}>
                <h1>Your Private Experience</h1>
                <h2>Пять дней, посвящённых себе</h2>
                <span>21–25 января 2027 · Флимс, Швейцария</span>
                <p>Пять дней совместного путешествия и четыре ночи в швейцарских Альпах. Мы <br />
                    встречаемся за обедом 21 января, и уже в первый день нас ждут две вечерние практики.</p>
            </div>

            <div className={styles.textBlock}>
                <div className={styles.textTitleWrapper}>
                    <h4>The Experience</h4>
                    <span>В стоимость программы входит</span>
                </div>
                <div className={styles.textWrapper}>
                    <span>Проживание и питание.</span>
                    <span>Йога, медитации, Sound Healing, вечерние практики и церемонии</span>
                    <span>Посещение SPA-комплекса: бассейн, сауны и отдых в атмосфере альпийской природы.</span>
                    <span>Знакомство с принципами питания Re-Aging</span>
                    <span>Aroma Atelier — создание индивидуального парфюма</span>
                </div>
            </div>
            
            <div className={styles.textBlock}>
                <div className={styles.textTitleWrapper}>
                    <h4>Beyond the Experience</h4>
                    <span>То, что останется с тобой</span>
                </div>
                <div className={styles.textWrapper}>
                    <span>Re-Aging Nutrition — Spermidin Duo, Cell Energy и специально подготовленная авторская смесь
                        Re-Aging Daily.</span>
                    <span>Aroma Rituals — Три ароматические композиции Young Living:
                        Forgiveness, Magnify Your Purpose, Light of Hope.</span>
                    <span>Personal Perfume & Body Oil — Твой индивидуальный аромат 2027 года и персональное
                        ароматическое масло для тела.</span>
                    <span>Liforme Yoga Mat — Премиальный коврик для наших совместных практик и дальнейших
                        занятий дома.</span>
                </div>
            </div>

            <div className={styles.costInfo}>
                <span>Всё это общей ценностью около 700 € уже входит в стоимость программы.</span>
                <h1>2’190 CHF</h1>
                <span>Стоимость индивидуального участия</span>
            </div>
            
            <div className={styles.optionalExperience}>
                <span>Optional Experience</span>
                <p>Оценка биологического возраста с помощью двух взаимодополняющих тестов:</p>
                <p>epiAge — эпигенетический возраст (метилирование ДНК).</p>
                <p>Molecular Profile — молекулярный возраст (анализ белкового профиля).</p>
                <p>Оба теста с индивидуальной интерпретацией результатов — 500 € (по желанию).</p>
            </div>
        </div>
    )
}

export default FiveDays