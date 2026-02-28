import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CertModel {
  id: number;
  intitule: string;
  organisme: string;
  dateObtention: string;
  dateExpiration: string | null;
  verifie: boolean;
  lienVerification: string;
  description: string;
  competences: string[];
  isOpen?: boolean; // Pour gérer l'état de l'accordéon
}

@Component({
  selector: 'app-certification',
  imports: [CommonModule],
  templateUrl: './certification.html',
  styleUrl: './certification.css'
})
export class Certification {
  certifs: CertModel[] = [
  {
    id: 1,
    intitule: 'Networking Basics',
    organisme: 'Cisco',
    dateObtention: '2026-02-23',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Fondamentaux des réseaux, protocoles IP, commutation et routage de base.',
    competences: ['TCP/IP', 'Routing', 'Switching', 'Network Configuration'],
    isOpen: false
  },
  {
    id: 2,
    intitule: 'Linux Essentials',
    organisme: 'Cisco',
    dateObtention: '2026-02-15',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Maîtrise de la ligne de commande Linux, gestion des fichiers et des permissions.',
    competences: ['Bash', 'Command Line', 'Open Source', 'System Administration'],
    isOpen: false
  },
  {
    id: 3,
    intitule: 'Introduction to Cybersecurity',
    organisme: 'Cisco',
    dateObtention: '2026-02-09',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Compréhension des cyber-attaques, de la protection des données et de la confidentialité.',
    competences: ['Threat Analysis', 'Data Protection', 'Security Ethics'],
    isOpen: false
  },
  {
    id: 4,
    intitule: 'ISC2 Candidate',
    organisme: 'ISC2',
    dateObtention: '2025-01-31', // Approximatif basé sur l'expiration
    dateExpiration: '2027-01-31',
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Engagement professionnel envers les standards de sécurité de l\'ISC2.',
    competences: ['Information Security', 'Professional Ethics', 'Security Standards'],
    isOpen: false
  },
  {
    id: 5,
    intitule: 'Google IT Support Professional Certificate (v2)',
    organisme: 'Coursera / Google',
    dateObtention: '2025-07-05',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Support technique complet : dépannage, service client, réseaux, OS et sécurité.',
    competences: ['Troubleshooting', 'Customer Service', 'System Administration', 'Network Services'],
    isOpen: false
  },
  {
    id: 6,
    intitule: 'Cybersecurity Fundamentals',
    organisme: 'IBM SkillsBuild',
    dateObtention: '2025-07-03',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Concepts de base de la cybersécurité, défense réseau et gestion des vulnérabilités.',
    competences: ['Network Security', 'Incident Response', 'IBM Security Tools'],
    isOpen: false
  },
  {
    id: 7,
    intitule: 'Google Cybersecurity Professional Certificate V2',
    organisme: 'Coursera / Google',
    dateObtention: '2025-06-15',
    dateExpiration: null,
    verifie: true,
    lienVerification: 'https://www.credly.com/users/franklin-kabisayi/badges',
    description: 'Préparation avancée aux rôles d\'analyste cybersécurité : Python, SQL et SIEM.',
    competences: ['Python', 'SQL', 'SIEM', 'Linux Security', 'Risk Management'],
    isOpen: false
  }
  ];

  toggleAccordion(certif: CertModel) {
    certif.isOpen = !certif.isOpen;
  }
}
