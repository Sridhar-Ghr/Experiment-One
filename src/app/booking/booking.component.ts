import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],  // ✅ FIXES ALL ERRORS
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent {

  movie: number = 0;
  tickets: number = 0;
  total: number = 0;
  message: string = '';
  submitted: boolean = false;

  calculatePrice() {
    this.total = this.movie * this.tickets;
  }

  bookTicket() {
    this.submitted = true;

    if (this.movie && this.tickets > 0) {
      this.message = "Booking successful!";
    } else {
      this.message = "Please select movie and valid tickets!";
    }
  }
}