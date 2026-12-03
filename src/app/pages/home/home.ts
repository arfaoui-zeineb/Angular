import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceServiceTs } from '../../services/conference--service.ts';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [CommonModule, FormsModule, RouterLink, OrganizerList],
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
  constructor(private conferenceService: ConferenceServiceTs) {
  }

  //2- Second method() to be executed
  ngOnInit(): void {
    this.title = 'Home 4DAS 9';
    this.listConferences = this.conferenceService.listConferences;
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
