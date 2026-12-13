import styles from './timeForYourself.module.css'
import extra_1 from '../../../assets/extra_1.png'

function TimeForYourself() {
    return (
        <div className={styles.timeForYourselfPage}>
            <div className={styles.titleWrapper}>
                <h1>Yoga, Meditation & Sound Healing</h1>
                <h2>Время для себя</h2>
            </div>

            <div className={styles.imageWrapper}>
                <img src={extra_1} alt="Группа женщин практикует медитацию в зале с видом на зимний лес" />
            </div>

            <div className={styles.textWrapper}>
                <p>Особое место в нашей программе занимают практики с известным индийским духовным
                    учителем и мастером медитации Пунну Васу (Punnu Wasu), который более 35 лет изучает и
                    преподаёт йогу, медитацию и духовные практики.</p>
            </div>

            <div className={styles.textBlockWrapper}>
                <div className={styles.textBlock}><p>Каждое утро с 8:00 до 9:15 —
                    йога в сопровождении живой
                    музыки.</p></div>
                <div className={styles.textBlock}><p>С 17:00 до 18:15 — вечерние
                    практики для расслабления,
                    восстановления сил и
                    внутреннего равновесия.</p></div>
                <div className={styles.textBlock}><p>С 21 по 23 января — особые
                    медитации и церемонии в
                    21:00 или 22:00.</p></div>
            </div>

            <hr className={styles.line} />

            <div className={styles.mainPracticeWrapper}>
                <div className={styles.practiceText}>
                    <h2>Ключевые практики внутреннего обновления</h2>
                    <p><strong>Active Consciousness Meditation</strong> — Динамическая медитация с ритмичным дыханием и
                        концентрацией на семи чакрах. Очищает энергетические каналы, освобождает от напряжения и
                        активирует внутреннюю энергию.</p>
                    <p><strong>Sacred Yantra Meditation</strong> —  Древняя практика с сакральной геометрией. Помогает успокоить
                        поток мыслей, углубить сосредоточенность и направить внимание внутрь</p>
                    <p><strong>Chakra Dhyana Meditation</strong> — Медитация на семь энергетических центров в сопровождении мантр.
                        Гармонизирует внутреннюю энергию и возвращает эмоциональное равновесие</p>
                </div>

                <div className={styles.practiceText}>
                    <h2>Практики гармонии и восстановления</h2>
                    <ul className={styles.practiceList}>
                        <li>
                            <strong>Sacred Water Flow</strong> —  осознанное движение в гармонии со стихией воды.
                        </li>
                        <li>
                            <strong>Floating Sound Healing </strong> —  глубокое расслабление на воде в сопровождении звуков.
                        </li>
                        <li>
                            <strong>Soul Sync Meditation</strong> —    внутренняя гармония и соединение с истинными намерениями.
                        </li>
                        <li>
                            <strong>Sound Healing</strong> —  путешествие в мир звука и состояния покоя.
                        </li>
                        <li>
                            <strong>Cacao Ceremony</strong> —  церемония, посвящённая открытию сердца и единению.
                        </li>
                    </ul>
                </div>
                <p className={styles.lastWords}>Все эти практики — возможность глубже познакомиться с собой, освободиться от лишнего и
                    открыть пространство для новых намерений, вдохновения и внутреннего роста.</p>
            </div>
        </div>
    )
}

export default TimeForYourself