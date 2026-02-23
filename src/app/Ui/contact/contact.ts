import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = '';
  email = '';
  subject = '';
  message = '';

  submit() {
    alert('Thank you for contacting us. This demo form is not yet connected to a backend.');
    this.name = '';
    this.email = '';
    this.subject = '';
    this.message = '';
  }
}
