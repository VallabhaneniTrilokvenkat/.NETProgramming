import { Component } from '@angular/core';
@Component({ selector: 'app-footer', standalone: true, styleUrl: './footer.component.css', template: `
<footer class="site-footer"><div class="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 py-4">
<div><span class="footer-brand">Flickhouse</span><span class="footer-note"> · A little more magic in movie night.</span></div>
<div class="footer-note">Made for the stories worth sharing <span class="footer-star">✳</span></div>
</div></footer>` })
export class FooterComponent {}
