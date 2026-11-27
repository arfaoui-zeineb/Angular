import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ORGANIZERS } from '../../data/organizers';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  //attribute
  title: string;
  listConferences: Conference[];
  searchTitle: string;

  //1- 1 method() to be executed in order
  //to create an instance Home
  constructor() {
  }

  //2- Second method() to be executed
  ngOnInit(): void {
    this.title = 'Home 4DAS 9';
    this.listConferences = [
      {
        id: 1,
        title: 'Angular Conference',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 48,
        date: '10-12-2026',
        picture: 'https://picsum.photos/seed/angular-conf/640/360',
        organizers: [ORGANIZERS[0], ORGANIZERS[1]],
      },
      {
        id: 2,
        title: 'Angular React',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 50,
        date: '10-11-2026',
        picture: 'https://picsum.photos/seed/angular-react/640/360',
        organizers: [ORGANIZERS[2], ORGANIZERS[3], ORGANIZERS[0]],
      },
      {
        id: 3,
        title: 'Angular Signals Day',
        description: 'Angular Signals',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 30,
        nbr_Participation: 12,
        date: '15-01-2027',
        picture: 'https://picsum.photos/seed/angular-signals/640/360',
        organizers: [],
      },
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
