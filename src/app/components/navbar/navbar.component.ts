import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  mobileMenuOpen = false;

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }

  links = [
    { label: 'Problema', fragment: 'problema' },
    { label: 'Soluzione', fragment: 'soluzione' },
    { label: 'Canali', fragment: 'canali' },
    { label: 'Servizi', fragment: 'servizi' },
    { label: 'Prezzi', fragment: 'prezzi' },
    { label: 'Casi d\'Uso', fragment: 'casi-uso' },
    { label: 'FAQ', fragment: 'faq' },
    { label: 'Contatti', fragment: 'contatti' },
  ];
}
