import { withBase } from "./paths";

export const services = [
  {
    number: "01",
    title: "Página web simple",
    description: "La opción económica que permite empezar tu camino en la web.",
    recommended: false,
    cheapOption: true,
    href: withBase("/servicios/diseno-de-paginas-web"),
  },
  {
    number: "02",
    title: "Sitio web completo",
    description:
      "La mejor opción si estás decidido/a a mostrar tus servicios de forma completa, prolija y profesional.",
    recommended: true,
    cheapOption: false,
    href: withBase("/servicios/diseno-de-paginas-web"),
  },
  {
    number: "03",
    title: "Configuración de GBP (Google Business Profile)",
    description:
      "Quizá tu ficha de Google Maps esté configurada a medias. Con esta opción vas a poder dejarla mucho más completa y asi Google te tiene más en cuenta.",
    recommended: true,
    cheapOption: false,
    href: withBase("/servicios/configuracion-perfil-google-maps"),
  },
  {
    number: "04",
    title: "Mantenimiento de sitios web existentes",
    description:
      "Servicio de mantenimiento para landing pages existentes o contratadas anteriormente por este medio.",
    recommended: true,
    cheapOption: false,
    href: withBase("/servicios/mantenimiento-web"),
  },
];
