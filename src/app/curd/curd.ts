import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-curd',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './curd.html',
  styleUrls: ['./curd.css'],
})
export class CURD implements OnInit {

  dummmycontact: string = '';
  dummypassword: string = '';

  compContact: string = '';
  compPassword: string = '';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.compContact = sessionStorage.getItem('contact') || '';
      this.compPassword = sessionStorage.getItem('password') || '';
      console.log('Session contact:', this.compContact);
      console.log('Session password:', this.compPassword);
    }
  }

  onSubmit() {debugger

    if (!this.dummmycontact || !this.dummypassword) {
      alert('Please fill all fields');
      return;
    }

    if (
      this.dummmycontact !== this.compContact ||
      this.dummypassword !== this.compPassword
    ) {
      alert('Invalid contact or password');
      return;
    }else {

    alert('Login Successful');
    }
    this.handelReset();
  }

  registerUser() {

    if (!this.dummmycontact || !this.dummypassword) {
      alert('Enter contact and password first');
      return;
    }

    alert('User Registered Successfully');

    this.compContact = this.dummmycontact;
    this.compPassword = this.dummypassword;

    this.handelReset();
  }

  handelReset() {
    this.dummmycontact = '';
    this.dummypassword = '';
  }

}