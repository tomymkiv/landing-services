import claudiaInicio from "./assets/portfolio_images/landing-claudia/Screenshot 2026-12-31 133447.png";
import claudiaAreas from "./assets/portfolio_images/landing-claudia/Screenshot 2026-12-31 133500.png";
import claudiaContacto from "./assets/portfolio_images/landing-claudia/Screenshot 2026-12-31 133521.png";

export const projects = [
  {
    slug: "dra-claudia-vergara",
    title: "Dra. Claudia Vergara",
    subtitle: "Abogada en Monte Grande.",
    description:
      "Landing page para un estudio jurídico dedicado a derecho penal, laboral y de familia. El sitio presenta sus áreas de práctica, su método de trabajo y un formulario de consulta claro, pensado para que las personas encuentren la información y se animen a contar su caso. Algunos datos pueden ser genéricos debido a que funciona como ejemplo.",
    tags: ["Abogados", "Landing page", "Monte Grande, Buenos Aires"],
    images: [
      {
        src: claudiaInicio,
        alt: "Portada del sitio de la Dra. Claudia Vergara con el título Defensa legal y compromiso",
        caption: "Inicio",
      },
      {
        src: claudiaAreas,
        alt: "Sección de áreas de práctica: derecho penal, laboral y de familia",
        caption: "Áreas de práctica",
      },
      {
        src: claudiaContacto,
        alt: "Sección de contacto con formulario de consulta",
        caption: "Contacto",
      },
    ],
  },
];
