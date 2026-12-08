import styles from "./fourthPage.module.css"
import windowImage from "../../assets/photo_2026-12-02_22-22-35.jpg"

function FourthPage() {
  return (
    <section className={styles.fourthPage}>
      <div className={styles.titleWrapper}>
        <h1>Beyond the Experience</h1>
        <h2>Вдохновение, которое остаётся</h2>
      </div>
      <div className={styles.contentWrapper}>
        <div className={styles.headingWrapper}>
          <h4>Yoga, Meditation & Sound Healing</h4>
          <h5>Путь к внутренней гармонии</h5>

          <div className={styles.textWrapper}>
            <p>
              На протяжении пяти дней нас будут сопровождать практики известного индийского духовного
              учителя и мастера медитации Пунну Васу.<br /><br />
              Утренняя йога в сопровождении живой музыки, глубокие медитации, дыхательные практики,
              Sound Healing и особенные вечерние церемонии помогут освободиться от накопленного
              напряжения, восстановить внутреннее равновесие и открыть пространство для новых намерений.
            </p>
          </div>
        </div>

        <div className={styles.headingWrapper}>
          <h4>Re-Aging Hypnomeditation</h4>
          <h5>Код молодости</h5>

          <div className={styles.textWrapper}>
            <p>
              В состоянии глубокого расслабления мы направим внимание внутрь себя, чтобы освободиться от
              ограничивающих представлений о возрасте и сформировать новые внутренние образы здоровья,
              жизненной силы и молодости.<br /><br />
              Мы создадим личное намерение, направленное на оздоровление и омоложение.<br /><br />
              Особую роль в этой практике сыграет ароматическая композиция <strong>Magnify Your Purpose</strong> от Young
              Living — аромат вдохновения, внутренней силы и осознанного намерения. Она станет чувственным
              якорем нашего внутреннего обновления, помогая возвращаться к этому состоянию и после
              завершения путешествия.
            </p>
          </div>
        </div>

        <div className={styles.headingWrapper}>
          <h4>Aroma Atelier</h4>
          <h5>Твой персональный аромат 2027 года</h5>

          <div className={styles.textWrapper}>
            <p>
              Мы погрузимся в искусство натуральной парфюмерии и создадим собственный изысканный
              парфюм из драгоценных эфирных масел. Его аромат станет отражением индивидуальности,
              вдохновения и новых намерений.<br /><br />
              На основе выбранной композиции мы также создадим персональное ароматическое масло для тела
              — для ухода за кожей, массажа и особенных моментов. Оба аромата станут чувственным
              напоминанием о нашем путешествии.
            </p>
          </div>
        </div>

      </div>
      <div className={styles.imageWrapper}>
        <img src={windowImage} alt="window" />
      </div>
    </section>
  )
}

export default FourthPage
