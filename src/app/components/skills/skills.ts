import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';

interface SkillCard {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  tags: string[];
}

@Component({
  selector: 'app-skills',
  imports: [NgOptimizedImage],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  // On utilise un signal pour la modal
  selectedSkill = signal<SkillCard | null>(null);

  // Liste des 4 domaines
  skills = signal<SkillCard[]>([
    {
      id: 'software',
      title: 'Software Engineering',
      image: '/images/ITdeveloper.jpg',
      shortDesc: 'Je conçois des applications avec passion en intégrant le DevSecOps.',
      fullDesc: 'Expertise en architecture logicielle, développement Backend (Node.js, Python) et Frontend (Angular). Focus sur la qualité du code et la sécurité dès la conception.',
      tags: ['Clean Code', 'API Design', 'DevSecOps', 'Architecture']
    },
    {
      id: 'cloud',
      title: 'Cloud and Infrastructure',
      image: '/images/ITsecurity.jpg',
      shortDesc: 'Automatiser la confiance : intégrer la sécurité au cœur du flux de production.',
      fullDesc: 'Maîtrise des environnements Cloud (AWS, Azure) et de l’Infrastructure as Code (Terraform). Mise en place de pipelines CI/CD sécurisés et scalables.',
      tags: ['AWS', 'Terraform', 'CI/CD', 'Docker']
    },
    {
      id: 'security',
      title: 'Security and Operation',
      image: '/images/ITcloud.jpg',
      shortDesc: "Verrouiller l'infrastructure moderne pour garantir des environnements contrôlés.",
      fullDesc: 'Supervision de la sécurité (SOC), analyse de vulnérabilités et gestion des incidents. Utilisation d’outils comme Wazuh, Splunk et Metasploit.',
      tags: ['SOC', 'Pentest', 'Hardening', 'Monitoring']
    },
    {
      id: 'compliance',
      title: 'Compliance and Laws',
      image: '/images/ITsupport.jpg',
      shortDesc: "Distinguer le bruit de la menace pour concentrer l'effort sur l'impact business.",
      fullDesc: 'Accompagnement sur les normes internationales (ISO 27001) et réglementations (RGPD). Audit de conformité et gestion des risques GRC.',
      tags: ['ISO 27001', 'RGPD', 'Audit', 'Risk Management']
    }
  ]);

  openModal(skill: SkillCard) {
    this.selectedSkill.set(skill);
  }

  closeModal() {
    this.selectedSkill.set(null);
  }
}
