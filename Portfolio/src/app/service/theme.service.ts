import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  // index.html sets data-theme before Angular starts (saved choice, else system preference).
  private readonly dark = signal(document.documentElement.dataset['theme'] === 'dark');

  readonly isDark = this.dark.asReadonly();

  toggle() {
    const dark = !this.dark();
    this.dark.set(dark);
    document.documentElement.dataset['theme'] = dark ? 'dark' : 'light';
    localStorage.setItem('darkMode', String(dark));
  }
}
