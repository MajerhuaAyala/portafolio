const sectionIdsByLocale = {
  es: {
    projects: "proyectos",
    experience: "experiencia",
    skills: "habilidades",
    about: "sobre-mi",
    contact: "contacto",
  },
  en: {
    projects: "projects",
    experience: "experience",
    skills: "skills",
    about: "about",
    contact: "contact",
  },
} as const

export type SectionKey = keyof (typeof sectionIdsByLocale)["es"]

export function resolveLocale(locale: string | undefined): keyof typeof sectionIdsByLocale {
  return locale === "en" ? "en" : "es"
}

export function sectionIds(locale: string | undefined) {
  return sectionIdsByLocale[resolveLocale(locale)]
}

export function sectionId(locale: string | undefined, key: SectionKey): string {
  return sectionIds(locale)[key]
}

export function sectionTitleId(locale: string | undefined, key: SectionKey): string {
  return `${sectionId(locale, key)}-title`
}
