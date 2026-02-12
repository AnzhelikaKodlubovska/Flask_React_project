import carpathiansImg from "../images/carpathians.jpg";
import greeceImg from "../images/greece.jpg";
import italyImg from "../images/italy.jpg";
import barcelonaImg from "../images/barcelona.jpg";
import istambulImg from "../images/istambul.jpg";
import lvivImg from "../images/lviv.webp";

export const tours = [
  {
    id: 1,
    title: "Магія Карпат",
    country: "Україна",
    price: "32000 грн",
    image: carpathiansImg,
    description: "Гірські пейзажі, гуцульська культура, термальні джерела.",
    nights: 7,
  },
  {
    id: 2,
    title: "Крит — гордість Середземномор'я",
    country: "Греція",
    price: "90000 грн",
    image: greeceImg,
    description:
      "Острівний відпочинок, пляжі, історія та середземноморська кухня.",
    nights: 9,
  },
  {
    id: 3,
    title: "Дитячі канікули у Римі",
    country: "Італія",
    price: "72000 грн",
    image: italyImg,
    description:
      "Рим — скарбниця історії та культури, де сучасність переплітається з величчю античних руїн.",
    nights: 7,
  },
  {
    id: 4,
    title: "Сонячна Барселона",
    country: "Іспанія",
    price: "56000 грн",
    image: barcelonaImg,
    description: "Гауді, море та іспанська енергія — відчуй дух Барселони.",
    nights: 6,
  },
  {
    id: 5,
    title: "Таємничий Стамбул",
    country: "Туреччина",
    price: "54000 грн",
    image: istambulImg,
    description: "Місто, де зустрічаються дві цивілізації — Схід і Захід.",
    nights: 8,
  },
  {
    id: 6,
    title: "Романтичний Львів",
    country: "Україна",
    price: "40000 грн",
    image: lvivImg,
    description: "Місто ароматної кави, музики та європейської вишуканості.",
    nights: 7,
  },
];
