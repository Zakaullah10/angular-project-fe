import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Data } from '../../services/data';
import { Api } from '../../services/api';
import { Auth } from '../../auth/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm!: FormGroup
  constructor(private toastr: ToastrService,private router: Router, private dataService: Data, private api: Api, private authService: Auth) { }


  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });
  }


  submitForm() {
    if (this.loginForm.invalid) {
      // mark all controls as touched to show validation messages
      this.loginForm.markAllAsTouched();
      return;
    }
    const formData = this.loginForm.value;
    this.api.Login(this.loginForm.value).subscribe({
      next: (res) => {
        this.toastr.success('Login successful', 'Success');
        // save token / navigate
        console.log(res);
        this.authService.saveUser(res);
        // success case
        this.dataService.setTitle({ title1: 'YOUR NAME', title2: 'WEB - DESIGNER' });
        this.router.navigate(['home'])
      },
      error: (err) => {
        console.error('Login failed', err);
      }
    });
    ;
  }

  onNavigate(): void {
    this.router.navigate([`sign-up`])
  }
}
