import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-bar',
  imports: [],
  templateUrl: './menu-bar.html',
  styleUrl: './menu-bar.css',
})
export class MenuBar {
  constructor(private router: Router) { }
  @Output() closeMenu = new EventEmitter<void>();

  close() {
    this.closeMenu.emit();
  }
  goToAbout(route: any) {
    this.router.navigate([`${route}`]);
    this.close()
  }
  logout() {
    this.router.navigate([`login`]);
    this.close()
    localStorage.clear();
  }

}
