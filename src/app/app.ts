import { Component, signal, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Skills } from './components/skills/skills';
import { SkillsCarousel } from './components/skills-carousel/skills-carousel';
import { Qualification } from './components/qualification/qualification';
import { Project } from './components/project/project';
import { Certification } from './components/certification/certification';
import { Contacts } from './components/contacts/contacts';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Hero, Skills, SkillsCarousel, Qualification, Project, Certification,
    Contacts, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Meet Franklin');
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      initFlowbite();

      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe(() => {
        setTimeout(() => initFlowbite(), 0);
      });
    }
  }
}
