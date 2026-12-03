import { Component } from '@angular/core';
import { Conference } from '../../models/conference';
import { ConferenceServiceTs } from '../../services/conference--service.ts';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-confirence',
  standalone: true,
  imports: [],
  templateUrl: './detail-confirence.html',
  styleUrl: './detail-confirence.css',
})
export class DetailConfirence {
  listConferences: Conference[];
  conference: any;


  constructor(
    private confService: ConferenceServiceTs,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    console.log(this.confService.listConferences);

    const id = this.currentRoute.snapshot.params['id'];
    console.log(id);

    // rechercher la conférence
    this.conference = this.confService.listConferences.find((conf: { id: any; }) => conf.id == id);
    console.log(this.conference);
}
}
