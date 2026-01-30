import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Data {
  private titleSource = new BehaviorSubject({title1: '', title2: ''});
  currentTitle = this.titleSource.asObservable();

  setTitle(title: {title1: string, title2: string}) {
    this.titleSource.next(title);
  }
}
