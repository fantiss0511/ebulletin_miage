import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header'; 

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PageHeaderComponent], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {}