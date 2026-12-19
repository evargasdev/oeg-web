import { SITE } from "./site";

export const SITE_URL = SITE.url;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_LOGO = new URL(SITE.logo, SITE_URL).href;

export const OG_IMAGE = {
  url: new URL(SITE.socialImage, SITE_URL).href,
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Observatorio de Estudios de Género - UQROO",
} as const;

export const PAGE_META = {
  home: {
    path: "/",
    title: "Observatorio de Estudios de Género | UQROO",
    description:
      "Generación y divulgación de conocimiento sobre violencias y desigualdades de género desde perspectivas críticas, feministas e interseccionales.",
  },
  about: {
    path: "/quienes-somos",
    title: "Quiénes somos | Observatorio de Estudios de Género",
    description:
      "Conoce al equipo, misión, visión y objetivo del Observatorio de Estudios de Género de la UQROO.",
  },
  work: {
    path: "/que-hacemos",
    title: "Qué hacemos | Observatorio de Estudios de Género",
    description:
      "Áreas de investigación, formación, divulgación y vinculación social del Observatorio de Estudios de Género.",
  },
  research: {
    path: "/investigacion",
    title: "Investigación | Observatorio de Estudios de Género",
    description:
      "Proyectos interdisciplinarios en curso y concluidos sobre género, violencias y desigualdades en los territorios de Quintana Roo.",
  },
  training: {
    path: "/formacion",
    title: "Formación | Observatorio de Estudios de Género",
    description:
      "Cursos, talleres, seminarios y actividades de formación con perspectiva de género del Observatorio de Estudios de Género.",
  },
  tools: {
    path: "/herramientas",
    title: "Herramientas interactivas | Observatorio de Estudios de Género",
    description:
      "Herramientas digitales del Observatorio de Estudios de Género para participar, reflexionar y construir conocimiento colectivo.",
  },
  repository: {
    path: "/repositorio",
    title: "Repositorio digital | Observatorio de Estudios de Género",
    description:
      "Consulta publicaciones, informes técnicos, tesis y materiales de divulgación del Observatorio de Estudios de Género.",
  },
  networks: {
    path: "/vinculacion",
    title: "Vinculación y redes | Observatorio de Estudios de Género",
    description:
      "Redes, colectivos e instituciones aliadas del Observatorio de Estudios de Género en Quintana Roo.",
  },
  voices: {
    path: "/voces-y-memorias",
    title: "Voces y memorias | Observatorio de Estudios de Género",
    description:
      "Relatos, saberes y memorias desde los territorios de Quintana Roo desde una perspectiva de género.",
  },
} as const;
