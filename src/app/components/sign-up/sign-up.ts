import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  signupForm: FormGroup;
  submitting = false;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone_number: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async onSubmit() {
    if (this.signupForm.invalid) return;

    this.submitting = true;
    const formData = this.signupForm.value;

    try {
      const res: any = await this.http.post('http://localhost:5000/api/auth/signup', formData).toPromise();
      alert(res.message);
      this.router.navigate([`/login`])
      this.signupForm.reset();
    } catch (err: any) {
      this.submitting = false;
      alert(err.error?.message || 'Signup failed');
    } finally {
      this.submitting = false;
    }
  }

  onNavigate(): void {
    this.router.navigate([`sign-up`])
  }
}
