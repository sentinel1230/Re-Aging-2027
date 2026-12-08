import houseImage from "../../assets/photo_2026-12-02_22-22-22.jpg"
import styles from "./firstPage.module.css"

function FirstPage() {
  return (
    <section className={styles.firstPage}>
      <img src={houseImage} alt="Отель зимой, Флимс" />

      <div className={styles.intro}>
        <p className={styles.eyebrow}>An exclusive winter experience</p>
        <h1>Re-Aging</h1>
        <h2>The Art of Renewal</h2>
        <p className={styles.subtitle}>Искусство внутреннего обновления</p>
        <p className={styles.tagline}>Restore. Renew. Rejuvenate.</p>
      </div>

      <hr />

      <div className={styles.details}>
        <p className={styles.lead}>Начни год в гармонии с собой.</p>
        <p className={styles.date}>21–25 января · Флимс, Швейцария</p>
      </div>
    </section>
  )
}

export default FirstPage
