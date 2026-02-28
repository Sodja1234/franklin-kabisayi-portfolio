import { Component,ElementRef, ViewChild, afterNextRender, ChangeDetectorRef } from '@angular/core';
import { NgOptimizedImage } from "@angular/common";

@Component({
  selector: 'app-project',
  imports: [NgOptimizedImage],
  templateUrl: './project.html',
  styleUrl: './project.css'
})
export class Project {
  @ViewChild('carousel', { static: false }) carousel!: ElementRef;
  @ViewChild('statsSection') statsSection!: ElementRef;

  countProjects = 0;
  countLabs = 0;
  countArticles = 0;
  readonly targets = { projects: 10, labs: 50, articles: 15 };
  hasAnimated = false;

  constructor(private cdr : ChangeDetectorRef) {
    // afterNextRender s'exécute uniquement côté client (navigateur)
    afterNextRender(() => {
      this.setupIntersectionObserver();
    });
  }

  setupIntersectionObserver() {
    // Maintenant, le code est en sécurité ici, le serveur ne le verra jamais
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.hasAnimated) {
        this.animateAll();
        this.hasAnimated = true;
      }
    }, { threshold: 0.5 }); // Se déclenche quand 20% est visible

    if (this.statsSection) {
      observer.observe(this.statsSection.nativeElement);
    }
  }

  animateAll() {
    // Durée fixée à 10 000ms (10 secondes) pour tout le monde
    const globalDuration = 10000;

    this.animateValue('countProjects', this.targets.projects, globalDuration);
    this.animateValue('countLabs', this.targets.labs, globalDuration);
    this.animateValue('countArticles', this.targets.articles, globalDuration);
  }

  animateValue(property: 'countProjects' | 'countLabs' | 'countArticles', target: number, duration: number) {
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Formule d'Ease-Out : f(t) = 1 - (1 - t)^3
      // Cela permet de ralentir progressivement sur les 10 secondes
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(easeOutProgress * target);

      if (this[property] !== currentValue) {
        this[property] = currentValue;
        this.cdr.detectChanges(); // Force la mise à jour visuelle
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }

  projects = [
    {
      title: 'Système d\'Audit de Vulnérabilités pour banques',
      category: 'Projets',
      date: 'Août 2024',
      description: 'Développement d\'un outil interne pour la surveillance du réseau intranet et l\'audit de sécurité des applications critiques.',
      image: 'assets/images/project-security.jpg', // Remplace par tes images
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'API de Services avec Laravel',
      category: 'Labs',
      date: 'Février 2025',
      description: 'Conception et documentation d\'une API robuste utilisant Swagger et Redmine pour la gestion des fonctionnalités backend.',
      image: 'assets/images/project-laravel.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Sécurité des Infrastructures Critiques',
      category: 'Articles',
      date: 'Janvier 2025',
      description: 'Rédaction d\'une directive technique sur les normes de sécurité pour la protection des systèmes d\'informations bancaires.',
      image: 'assets/images/project-article.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'ERP pour Banque',
      category: 'Projets',
      date: 'Août 2024',
      description: 'Développement d\'un outil interne pour la surveillance du réseau intranet et l\'audit de sécurité des applications critiques.',
      image: 'assets/images/project-security.jpg', // Remplace par tes images
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Deploiemnent du BGP en Rdc',
      category: 'Labs',
      date: 'Février 2025',
      description: 'Conception et documentation d\'une API robuste utilisant Swagger et Redmine pour la gestion des fonctionnalités backend.',
      image: 'assets/images/project-laravel.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Authentification first step',
      category: 'Articles',
      date: 'Janvier 2025',
      description: 'Rédaction d\'une directive technique sur les normes de sécurité pour la protection des systèmes d\'informations bancaires.',
      image: 'assets/images/project-article.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Système d\'Audit de Vulnérabilités',
      category: 'Projets',
      date: 'Août 2024',
      description: 'Développement d\'un outil interne pour la surveillance du réseau intranet et l\'audit de sécurité des applications critiques.',
      image: 'assets/images/project-security.jpg', // Remplace par tes images
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Implémenter le rate-limit dans Laravel',
      category: 'Labs',
      date: 'Février 2025',
      description: 'Conception et documentation d\'une API robuste utilisant Swagger et Redmine pour la gestion des fonctionnalités backend.',
      image: 'assets/images/project-laravel.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    },
    {
      title: 'Click-Jacking Attack commetn contrers',
      category: 'Articles',
      date: 'Janvier 2025',
      description: 'Rédaction d\'une directive technique sur les normes de sécurité pour la protection des systèmes d\'informations bancaires.',
      image: 'assets/images/project-article.jpg',
      authorName: 'Franklin Kabisayi',
      authorImg: 'assets/images/me.jpg'
    }
  ];

  /**
   * Fonction de défilement intelligente
   * @param direction 'left' ou 'right'
   */
  scroll(direction: 'left' | 'right') {
    if (!this.carousel) return;

    const container = this.carousel.nativeElement;

    // On calcule la largeur d'une seule carte + son gap
    // Pour que le défilement soit fluide et s'aligne sur les cartes
    const firstItem = container.querySelector('.flex-none') as HTMLElement;
    const gap = 24; // correspond à gap-6 de Tailwind

    if (firstItem) {
      const cardWidth = firstItem.offsetWidth + gap;

      // On définit combien de cartes faire défiler selon l'écran
      // Window.innerWidth nous donne la taille de l'écran
      let cardsToScroll = 1;
      if (window.innerWidth >= 1024) cardsToScroll = 3; // Desktop
      else if (window.innerWidth >= 768) cardsToScroll = 2; // Tablette

      const scrollAmount = cardWidth * cardsToScroll;

      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  }

}
