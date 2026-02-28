import { Component, signal } from '@angular/core';

interface TimelineItem {
  year: string;
  title: string;
  titleDetails: string;      // Visible au survol du titre
  organization: string;
  orgDetails: string;        // Visible au survol de l'organisation
  contractType: string;
  contractDetails: string;    // Visible au survol du type de contrat
  side: 'left' | 'right';
  references: string | null;
}

@Component({
  selector: 'app-qualification',
  imports: [],
  templateUrl: './qualification.html',
  styleUrl: './qualification.css'
})
export class Qualification {
  qualifications = signal<TimelineItem[]>([
    {
      year: 'Février 2026 - Present',
      title: 'DevSecOps Engineer',
      titleDetails: 'intégrer la sécurité de manière proactive à chaque étape du cycle de développement logiciel (SDLC), du code à la production, en automatisant les contrôles et en adoptant une approche shift-left (sécurité déplacée vers la gauche/le début).',
      organization: 'Orange Digital Center, Orange RDC',
      orgDetails: 'Écosystème physique gratuit et ouvert à tous, regroupant des programmes dédiés au numérique et à l\'entrepreneuriat',
      contractType: 'Stage Professionnel',
      contractDetails: 'Cloud Practitionner, Devops Practitionner, Cybersecurity',
      side: 'left',
      references: 'Gilbert Mbula Mboma, AWS Cloud Re-Start Program Specialist'
    },
    {
      year: 'Février 2025 - Juillet 2025',
      title: 'FullStack Developer',
      titleDetails: 'Conception d’interfaces web et développement de services avec Laravel. Collaboration via Git/GitLab, Swagger et Redmine.',
      organization: 'Orange Digital Center, Orange RDC',
      orgDetails: 'Écosystème physique gratuit et ouvert à tous, regroupant des programmes dédiés au numérique et à l\'entrepreneuriat',
      contractType: 'Stage Professionnel',
      contractDetails: 'Développement d’applications et travail en équipe agile.',
      side: 'left',
      references: 'Alain Mangana, Head of Digital Academy'
    },
    {
      year: 'Juillet 2024 - Aout 2024',
      title: 'Sceurity Analyst',
      titleDetails: 'Spécialiste chargé de surveiller, détecter et analyser les menaces informatiques pour protéger les systèmes d\'une entreprise',
      organization: 'Banque Centrale du Congo',
      orgDetails: 'La Banque Centrale du Congo (BCC) est l\'institution publique suprême de la République Démocratique du Congo, responsable de la stabilité monétaire, de l\'émission du franc congolais (CDF) et de la supervision du système financier. Elle veille à la maîtrise de l\'inflation et à la stabilité du taux de change',
      contractType: 'Stage',
      contractDetails: 'Stage Académique',
      side: 'left',
      references: 'Abel Boy, IT Security Officer'
    },
    {
      year: 'Décembre 2024',
      title: 'Audit des Systèmes d\'information ',
      titleDetails: 'Formation approfondie sur la L\'audit des systèmes d\'information (SI) est une évaluation méthodique et indépendante de l\'ensemble de l\'infrastructure informatique d\'une entreprise (matériel, logiciels, réseaux, sécurité) et de ses processus.',
      organization: 'Orange Digital Center, Orange RDC',
      orgDetails: 'Écosystème physique gratuit et ouvert à tous, regroupant des programmes dédiés au numérique et à l\'entrepreneuriat',
      contractType: 'Certification',
      contractDetails: 'Formation certifiante sans examen',
      side: 'right',
      references: null
    },
    {
      year: '2019 - 2025',
      title: 'Licence en Sciences Informatiques',
      titleDetails: 'Spécialisation ',
      organization: 'Université de Kinshasa (UNIKIN)',
      orgDetails: 'L\'Université de Kinshasa (UNIKIN) est le principal établissement public d\'enseignement supérieur et de recherche de la République Démocratique du Congo, situé sur le Mont-Amba à Lemba, Kinshasa. Fondée en 1954 sous le nom d\'Université Lovanium, elle est réputée comme l\'une des plus prestigieuses institutions universitaires du pays et de la région',
      contractType: 'Diplôme',
      contractDetails: 'Diplôme académique par validation des crédits',
      side: 'right',
      references: null
    },
    {
      year: '2013 - 2019',
      title: 'Diplôme d\'état Scientifique, Mathématiques-Physique',
      titleDetails: 'Spécialisation ',
      organization: 'Collège Saint-Raphael',
      orgDetails: 'Le Collège Saint-Raphaël est un établissement d\'enseignement secondaire situé dans la commune de Limete à Kinshasa, en République Démocratique du Congo. Il est reconnu pour son influence positive sur le rendement scolaire, notamment au niveau de la 8ème année et de la 1ère année secondaire. ',
      contractType: 'Diplôme',
      contractDetails: 'Diplôme de fin d\'études secondaires',
      side: 'right',
      references: null
    }
  ]);
  // Dans ton composant, crée deux listes dérivées (ou utilise des filtres dans le template)
  get formations() {
    return this.qualifications().filter(q => q.contractType === 'Formation' || q.contractType === 'Certification' || q.contractType === 'Diplôme');
  }

  get experiences() {
    return this.qualifications().filter(q => q.contractType !== 'Formation' && q.contractType !== 'Certification' && q.contractType !== 'Diplôme');
  }
}
