import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';


interface Job {
title:string;
company: string;
status:'Applied'| 'Interview' | 'Offer' | 'Rejected';
}


@Component({
  selector: 'app-dashboard',
  standalone:true,
  imports: [CommonModule,MatCardModule,MatButtonModule,MatChipsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard {
jobs: Job[] = [
  {title:'Frontend Developer', company: 'Google', status: 'Interview' },
  { title: 'Angular Engineer', company: 'microsoft', status: 'Applied' },
  { title: 'UI Developer', company: 'Amazon', status: 'Offer'},
  { title: 'Web Designer', company: 'StartupX', status: 'Rejected' }
];
}
