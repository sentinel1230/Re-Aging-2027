
import styles from "./fifthPage.module.css"
import womanImage from '../../assets/photo_2026-12-02_22-30-00.jpg'
import { extraPages } from "../extraPages"

function FifthPage() {
  return (
    <section className={styles.fifthPage}>
      <div className={styles.imageWrapper}>
        <img src={womanImage} alt="woman" />
        <div className={styles.headingWrapper}>
          <h4>“The future cannot be predicted, but futures can be invented.”</h4>
          <span>Dennis Gabor · Inventing the Future, 1963</span>
        </div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.textWrapper}>
          <p>«Искусство внутреннего обновления» открывает серию эксклюзивных программ Re-Aging
            Experience.<br /><br />
            Уже во время нашей первой встречи ты познакомишься с отдельными элементами моей
            концепции Re-Aging — искусства здорового старения и активного восстановления жизненной
            энергии и молодости.<br /><br />
            Re-Aging — новое поколение программ здоровья и омоложения, объединяющих современные
            научные знания в области эпигенетики, медицины питания и нейропсихологии.</p>
        </div>
        <div className={styles.midTextWrapper}>
          <span>В основе концепции лежат три взаимодополняющих направления:</span>

          <div className={styles.midHeadingWrapper}>
            <h4>Nutrition & Fasting</h4>
            <p>Научно обоснованные стратегии питания и голодания.</p>
          </div>

          <div className={styles.midHeadingWrapper}>
            <h4>Mind & Resilience</h4>
            <p>Ментальный баланс и укрепление внутренней устойчивости.</p>
          </div>
          
          <div className={styles.midHeadingWrapper}>
            <h4>Body & Regeneration</h4>
            <p>Физическое восстановление и глубокое расслабление.</p>
          </div>

        </div>
        <div className={styles.textWrapper}>
          <p>Объединяя эти направления в единую персонализированную систему, мы стремимся
            поддерживать здоровье клеток, естественные процессы регенерации организма и снижать
            биологический возраст.<br /><br />
            В следующих программах мы подробнее познакомимся с аутофагией, клеточным
            обновлением, имитацией голодания, обменом веществ и научными подходами к здоровому
            долголетию.</p>
        </div>

        <div className={styles.finalSentence}>
          <span>Re-Aging — не временный тренд, а осознанная инвестиция
            в своё здоровье, молодость и жизненную энергию.</span>
        </div>

        <nav className={styles.infoWrapper} id="info">
          <h2>Дополнительная информация</h2>
          <div className={styles.infoRefWrapper}>
            {extraPages.map(({slug, title}) => (
              <a key={slug} href={`#/${slug}`}>{title}</a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  )
}

export default FifthPage
