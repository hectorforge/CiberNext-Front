import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { CookieService } from 'ngx-cookie-service';
import { CommonModule } from '@angular/common';
import { environment } from '@envs/environment';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterLink],
  templateUrl: './navbar.html'
})
export class Navbar {
  private router = inject(Router);
  private authService = inject(AuthService);
  private cookieService = inject(CookieService);

  usuario: any = null;
  isMenuOpen = false;
  isDropdownOpen = false;

  ngOnInit(): void {
    if (this.isLoggedIn()) {
      this.authService.getProfile().subscribe({
        next: (data) => {
          this.usuario = data;
        },
        error: (err) => {
          console.error('Error al obtener perfil:', err);
        }
      });
    }
  }

  isLoggedIn(): boolean {
    return this.cookieService.check('authToken');
  }

  getFotoPerfil(): string {
    const foto = this.usuario?.fotoPerfil;

    if (foto && foto.startsWith('http')) {
      return foto; // Ya es una URL completa
    }

    return environment.URLBase + (foto ?? '');
  }

  getNombreCompleto(): string {
    return this.usuario ? `${this.usuario.nombre} ${this.usuario.apellido}` : '';
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
