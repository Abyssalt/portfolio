import hersLogo from '../assets/logos/HERS_0.png'
import pierrardLogo from '../assets/logos/amp_logo.png'

export const education = [
  {
    id: 'hers-bachelier',
    period: { fr: "2022 - Aujourd'hui", en: '2022 - In progress' },
    school: 'Haute École Robert Schuman',
    website: 'https://hers.be/formations/economique/bachelier-en-informatique/',
    logo: hersLogo,
    degree: {
      fr: "Bachelier en Informatique, orientation développement d'applications",
      en: "Bachelor's degree in Computer Science, application development",
    },
  },
  {
    id: 'pierrard-technicien',
    period: { fr: '2020 - 2022', en: '2020 - 2022' },
    school: 'Institut des Arts & Métiers de Pierrard',
    website: 'https://pierrard.be/fiche/technicien-en-informatique/',
    logo: pierrardLogo,
    degree: { fr: 'Technicien en informatique', en: 'IT Technician' },
  },
]
