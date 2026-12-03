import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';
import { ORGANIZERS } from '../data/organizers';

@Injectable({
  providedIn: 'root',
})
export class ConferenceServiceTs {
  listConferences: Conference[] = [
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

  getConferences(): Conference[] {
    return this.listConferences;
  }

  getConferenceById(id: number): Conference | undefined {
    return this.listConferences.find((c) => c.id === id);
  }
}
