import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resgister',
  imports: [FormsModule],
  templateUrl: './resgister.html',
  styleUrl: './resgister.css',
})
export class Resgister {
  name: string = '';
  email: string = ''
  contact: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private router: Router) {}
  validateEmail(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }
  
  validateContact(contact: string): boolean {
    const contactPattern = /^\d{10}$/;
    return contactPattern.test(contact);
  }

  onSubmit() {
    if (!this.name || !this.email || !this.contact || !this.password || !this.confirmPassword) {
      alert('Please fill in all fields!');
      return;
    }else if (!this.validateEmail(this.email)) {
      alert('Please enter a valid email address!');
      return;
    } else if (!this.validateContact(this.contact)) {
      alert('Please enter a valid contact number!');
      return;
    }else if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    sessionStorage.setItem("contact", this.contact);
    sessionStorage.setItem("password", this.password);
    console.log('Name:', this.name);
    console.log('Email:', this.email);
    console.log('Contact:', this.contact);
    console.log('Password:', this.password);
    console.log('Confirm Password:', this.confirmPassword);
    alert('Form submitted successfully! Now redirecting to login...');
    this.handelReset();
    this.router.navigate(['/']);
  }

  handelReset() {
    this.name = '';
    this.email = '';
    this.contact = '';
    this.password = '';
    this.confirmPassword = '';
  }
}
