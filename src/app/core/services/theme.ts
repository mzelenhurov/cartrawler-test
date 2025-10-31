import { Injectable, signal } from '@angular/core';

export type ThemeName = 'light' | 'dark';
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<ThemeName>('light');

  constructor() {
    const current = document.documentElement.getAttribute('data-theme') as ThemeName | null;
    if (current === 'dark' || current === 'light') this.theme.set(current);
  }

  apply(theme: ThemeName) {
    this.theme.set(theme);
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEY, theme); }
    catch {}
  }

  toggle() {
    this.apply(this.theme() === 'light' ? 'dark' : 'light');
  }
}
