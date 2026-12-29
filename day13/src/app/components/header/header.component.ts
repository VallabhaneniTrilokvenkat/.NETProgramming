import { Component } from '@angular/core';
@Component({ selector: 'app-header', standalone: true, styleUrl: './header.component.css', template: `
<nav class="navbar navbar-expand-lg site-nav"><div class="container py-2">
<a class="navbar-brand d-flex align-items-center gap-2" href="#top"><span class="brand-mark">F</span><span>Flick<span class="brand-light">house</span></span></a>
<div class="d-flex align-items-center gap-3"><span class="nav-note d-none d-sm-inline">Your next great night out</span><a class="btn btn-nav" href="#movies">Explore films <span aria-hidden="true">↗</span></a></div>
</div></nav>` })
export class HeaderComponent {}
