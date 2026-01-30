import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'Angular';
  price = 1234.5;
  today = new Date();
  percent = 0.3495;
  logoPath = 'rpLogoWhite.png';
  items = [{
    name: "HTML",
    icon: "."
  }, {
    name: "CSS",
    icon: "."
  }, {
    name: "JavaScript",
    icon: "."
  }, {
    name: "RectJs",
    icon: "."
  }, {
    name: "NodeJs",
    icon: "."
  }, {
    name: "NextJs",
    icon: "."
  }, {
    name: "NustJs",
    icon: "."
  }, {
    name: "Angular",
    icon: "."
  }]

  projects = [
    { name: 'Project 1' },
    { name: 'Project 2' },
    { name: 'Project 2' }
  ];

  constructor(private route: Router) { }

  goToNextRoute(route: any) {
    this.route.navigate([`${route}`])
  }

}
