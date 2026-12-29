import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home', imports: [RouterLink],
  template: `
    <main class="container py-5"><section class="hero row align-items-center g-4">
      <div class="col-lg-6"><span class="eyebrow">CARE THAT'S CLOSE TO HOME</span><h1 class="display-4 fw-bold mt-3">Your health deserves <span>the best care.</span></h1><p class="lead text-muted mt-3">At CarePoint Hospital, our experienced doctors and friendly team are here to help you feel your best.</p><a class="btn btn-primary btn-lg mt-3" routerLink="/appointments">Book an appointment <span aria-hidden="true">→</span></a>
        <div class="hero-points mt-4"><span>✓ Experienced doctors</span><span>✓ Easy online booking</span><span>✓ Compassionate care</span></div>
      </div>
      <div class="col-lg-6"><div class="hero-picture"><img [src]="hospitalImage" alt="A bright, welcoming hospital reception" /><div class="floating-note"><span>✚</span><div><strong>Here for you</strong><small>Every step of the way</small></div></div></div></div>
    </section>
    <section class="row g-3 mt-5"><div class="col-md-4"><div class="info-card"><span>01</span><h3>Choose your doctor</h3><p>Find the right specialist for your needs.</p></div></div><div class="col-md-4"><div class="info-card"><span>02</span><h3>Pick a time</h3><p>Book a convenient appointment online.</p></div></div><div class="col-md-4"><div class="info-card"><span>03</span><h3>Get better care</h3><p>Our team will be ready to welcome you.</p></div></div></section></main>
  `,
})
export class HomeComponent {
  hospitalImage = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85';
}
