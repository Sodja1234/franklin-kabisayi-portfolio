import { Component, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Tech {
  name: string;
  logo: string;
}

interface StackSlide {
  category: string;
  description: string;
  techs: Tech[]; // Liste des technos pour cette slide
}

@Component({
  selector: 'app-skills-carousel',
  standalone: true,
  imports: [],
  templateUrl: './skills-carousel.html'
})
export class SkillsCarousel {
  currentIndex = signal(0);

  slides = signal<StackSlide[]>([
    {
      category: 'Développement Backend & Outils',
      description: 'Conception d’architectures modulaires et gestion du cycle de vie logiciel.',
      techs: [
        { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
        { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
        { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },

        { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@3.13.0/icons/postgresql.svg' },
        { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@3.13.0/icons/mysql.svg' },
        { name: 'MariaDB', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@3.13.0/icons/mariadb.svg' },
        { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },

        { name: 'Git', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@3.13.0/icons/git.svg' },
        { name: 'Postman', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@3.13.0/icons/postman.svg' },
        { name: 'W3C', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/w3c.svg' }
      ]
    },
    {
      category: 'Cloud, OS & Infrastructure',
      description: 'Pilotage d’infrastructures cloud scalables et automatisation système.',
      techs: [
        { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'GitLab', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' },
        { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { name: 'Terraform', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg' },
        { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
        { name: 'Windows', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
        { name: 'Bash', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
        { name: 'PowerShell', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powershell/powershell-original.svg' }
      ]
    },
    {
      category: 'Cyber-Sécurité & Audit',
      description: 'Analyse de vulnérabilités et monitoring défensif des SI.',
      techs: [
        { name: 'Wazuh', logo: '/images/wazuh.svg' },
        { name: 'Splunk', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/splunk.svg' },
        { name: 'Burp Suite', logo: '/images/burpsuite.jpeg' },
        { name: 'Wireshark', logo: '/images/wireshark.svg' },
        { name: 'Nmap', logo: '/images/nmap.png' },
        { name: 'Metasploit', logo: '/images/metasploit.png' },
        { name: 'JohnTheRipper', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/linux.svg' }, // Placeholder OS
        { name: 'OWASP', logo: '/images/owasp.png' },
        { name: 'MITRE ATT&CK', logo: '/images/mitre.svg' }, // Icone de cible
        { name: 'NIST', logo: '/images/nist.svg' } // Icone de norme
      ]
    },
    {
      category: 'Conformité & Gouvernance',
      description: 'Respect des cadres réglementaires et méthodes agiles de gestion.',
      techs: [
        { name: 'ISO 27001', logo: '/images/iso.svg' }, // Icone de verrou/check
        { name: 'ISO 20000', logo: '/images/iso.svg' }, // Icone de verrou/check
        { name: 'ISO 25010', logo: '/images/iso.svg' }, // Icone de verrou/check
        { name: 'GDPR', logo: '/images/gdpr.jpg' }, // Placeholder EU
        { name: 'PCI DSS', logo: '/images/pcidss.png' },
        { name: 'Scrum', logo: '/images/scrum.svg' },
        { name: 'Kanban', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/trello.svg' },
        { name: 'COBIT', logo: '/images/cobit.svg' },
        { name: 'HIPAA', logo: 'https://logowik.com/content/uploads/images/hipaa-compliant2648.jpg' }
      ]
    }
  ]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      setInterval(() => this.next(), 8000); // Un peu plus long pour laisser le temps de lire
    }
  }

  next() {
    this.currentIndex.update(i => (i + 1) % this.slides().length);
  }

  prev() {
    this.currentIndex.update(i => (i - 1 + this.slides().length) % this.slides().length);
  }

  goTo(index: number) {
    this.currentIndex.set(index);
  }
}
