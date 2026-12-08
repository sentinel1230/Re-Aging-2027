import styles from "./thridPage.module.css"

import bodyImage from "../../assets//photo_2026-12-02_22-22-42.jpg"
import nutritionImage from "../../assets/photo_2026-12-02_22-23-08.jpg"
import natureImage from "../../assets/photo_2026-12-02_22-25-17.jpg"

function ThridPage() {
  return (
    <section className={styles.secondPage}>
      <div className={styles.titleWrapper}>
        <h1>Body, Nature & Nutrition</h1>
        <h2>Забота о теле в гармонии с природой</h2>
      </div>

      <div className={styles.contentWrapper}>
        <div className={`${styles.row} ${styles.body}`}>
          <div className={styles.imageWrapper}>
            <img src={bodyImage} alt="body" />
          </div>

          <div className={styles.textWrapper}>
            <h4>Body · Забота о теле</h4>
            <p>Утренняя йога поможет начать день с
              бодростью, энергией и хорошим настроением, а
              вечерние практики — расслабиться, снять
              напряжение и восстановить силы.</p>
          </div>
        </div>

        <div className={`${styles.row} ${styles.body}`}>
          <div className={styles.imageWrapper}>
            <img src={nutritionImage} alt="nutrition" />
          </div>

          <div className={styles.textWrapper}>
            <h4>Nutrition · Здоровье со вкусом</h4>
            <p>За завтраком я покажу, как простые
              изменения помогут сделать питание более
              сбалансированным и полезным для обмена
              веществ — без строгих ограничений и
              необходимости отказываться от удовольствия
              от еды.
              <br/><br/>
              На обед мы отправимся в ресторан, где готовят
              из качественных региональных продуктов.
              Вечером нас ждут полезные лёгкие закуски,
              специально приготовленные для нашей
              группы.
              <br/><br/>
              Ты познакомишься с принципами питания
              Re-Aging и узнаешь, как поддерживать
              здоровый обмен веществ в повседневной
              жизни.</p>
          </div>
        </div>

        <div className={`${styles.row} ${styles.body}`}>
          <div className={styles.imageWrapper}>
            <img src={natureImage} alt="nature" />
          </div>

          <div className={styles.textWrapper}>
            <h4>Nature & Spa · В гармонии с природой</h4>
            <p>В нашем распоряжении трёхуровневый
              SPA-комплекс площадью 750 м² с бассейном из
              натурального зелёного гранита, панорамными
              окнами, саунами, паровой баней и зонами
              отдыха.<br/><br/>
              В программе предусмотрено свободное время
              для SPA, массажа и прогулок на свежем горном
              воздухе.<br/><br/>
              При желании можно посетить
              дополнительный Glow Workshop, посвящённый
              естественной красоте и уходу за собой.</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ThridPage
