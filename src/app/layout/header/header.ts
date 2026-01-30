import { Component, EventEmitter, Output } from '@angular/core';
import { MenuBar } from '../menu-bar/menu-bar';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, Subject } from 'rxjs';
import { Data } from '../../services/data';

@Component({
  selector: 'app-header',
  imports: [MenuBar, CommonModule,],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title1 = '';
  title2 = '';
  isMenuOpen = false;

  constructor(private router: Router, private route: ActivatedRoute, private dataService: Data) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        let currentRoute = this.route.root;

        while (currentRoute.firstChild) {
          currentRoute = currentRoute.firstChild;
        }
        console.log(currentRoute.snapshot.data['title1']);
        this.title1 = currentRoute.snapshot.data['title1'] || '';
        this.title2 = currentRoute.snapshot.data['title2'] || '';
        console.log(this.title1, this.title2);
      });
    this.dataService.currentTitle.subscribe(data => {
      this.title1 = data.title1;
      this.title2 = data.title2;
    });

  }

  openMenuBar() {
    this.isMenuOpen = true;
  }

  closeMenuBar() {
    this.isMenuOpen = false;
  }


}
