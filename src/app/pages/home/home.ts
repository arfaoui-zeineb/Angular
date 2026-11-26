import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

export interface Conference {
  picture: string;
  title: string;
  date: string;
  adress: string;
  available_Places: number;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  conferences: Conference[] = [
    {
      picture: 'https://picsum.photos/seed/conf1/640/360',
      title: 'Data Summit Tunisie',
      date: '2026-12-05',
      adress: 'Palais des Congrès, Tunis',
      available_Places: 120,
      description: "Une journée dédiée au Big Data, à l'analytique et à l'intelligence artificielle avec des experts du secteur.",
    },
    {
      picture: 'https://picsum.photos/seed/conf2/640/360',
      title: 'Cloud & DevOps Day',
      date: '2026-12-12',
      adress: 'Technopole El Ghazala, Ariana',
      available_Places: 12,
      description: 'Ateliers pratiques sur Docker, Kubernetes et les pipelines CI/CD pour automatiser vos déploiements.',
    },
    {
      picture: 'https://picsum.photos/seed/conf3/640/360',
      title: 'AI & Innovation Forum',
      date: '2027-01-16',
      adress: 'Cité de la Culture, Tunis',
      available_Places: 85,
      description: "Intelligence artificielle générative, éthique et cas d'usage concrets en entreprise.",
    },
    {
      picture: 'https://picsum.photos/seed/conf4/640/360',
      title: 'Cybersecurity Conference',
      date: '2027-01-23',
      adress: 'Hôtel Laico, Tunis',
      available_Places: 0,
      description: "Menaces actuelles, bonnes pratiques et retours d'expérience de RSSI et d'experts en sécurité.",
    },
    {
      picture: 'https://picsum.photos/seed/conf5/640/360',
      title: 'E-Commerce Expo',
      date: '2027-02-06',
      adress: 'Parc des Expositions, Sfax',
      available_Places: 200,
      description: 'Stratégies de vente en ligne, marketing digital, SEO et analyse des données clients.',
    },
    {
      picture: 'https://picsum.photos/seed/conf6/640/360',
      title: 'Web & Mobile Meetup',
      date: '2027-02-20',
      adress: 'Centre Urbain Nord, Tunis',
      available_Places: 5,
      description: 'Angular, React et développement mobile : tendances, bonnes pratiques et démonstrations en direct.',
    },
  ];
}
