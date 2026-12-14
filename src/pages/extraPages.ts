import TimeForYourself from './extra/timeForYourself/timeForYourself'
import Aroma from './extra/aroma/aroma'
import Booking from './extra/booking/booking'
import FiveDays from './extra/fiveDays/fiveDays'
import Contact from './extra/contact/contact'

export const extraPages = [
    { slug: 'time', title: 'Время для себя', footerText: "Awaken your energy. Discover your inner self.", Component: TimeForYourself },
    { slug: 'aroma', title: 'Искусство создания индивидуального аромата', footerText: "Your scent. Your essence. Your new beginning.", Component: Aroma },
    { slug: 'booking', title: 'Бронирование и оплата', footerText: "", Component: Booking },
    { slug: 'five', title: 'Пять дней, посвящённых себе', footerText: "Your journey continues.", Component: FiveDays },
    { slug: 'contact', title: 'Контакты и общение', footerText: "", Component: Contact },
]