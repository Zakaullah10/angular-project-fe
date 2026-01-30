import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import { interval, Subject, Subscription, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormControl, Validators } from '@angular/forms';


@Component({
  selector: 'app-about',
  imports: [CommonModule, FormsModule,ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  loginForm!: FormGroup

  count = signal(10)
  private destroy$ = new Subject<void>();
  constructor(private router: Router, private api: Api) { }
  goToNextRoute(route: any) {
    this.router.navigate([`${route}`])
  }
  ngOnInit(): void {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required, Validators.minLength(3)]),
      password: new FormControl('', Validators.required)
    });
  }

  submitForm() {
    if (this.loginForm.invalid) {
      // mark all controls as touched to show validation messages
      this.loginForm.markAllAsTouched();
      return;
    }
  }


}
// Method 1 simple Subscribe()
// simple subscribe()
// ngOnInit(): void {
//   this.api.getData().subscribe({
//     next: (res) => {
//       console.log('API Data:', res);
//       this.data = res;
//     },
//     error: (err) => {
//       console.error(err);
//     }
//   });
// }

// Method 2 Manual Subscription + unSubscribe()
// private apiSub!: Subscription;

// ngOnInit(): void {
//   this.apiSub = this.api.getData().subscribe({
//     next: (res) => {
//       console.log(res);
//     }
//   });
// }

// ngOnDestroy(): void {
//   this.apiSub?.unsubscribe();
// }


// Method 3 – takeUntil() (Best Practice ⭐)

// private destroy$ = new Subject<void>();

// ngOnInit(): void {
//   this.api.getData()
//     .pipe(takeUntil(this.destroy$))
//     .subscribe(res => {
//       console.log(res);
//     });
// }

// ngOnDestroy(): void {
//   this.destroy$.next();
//   this.destroy$.complete();
// }
