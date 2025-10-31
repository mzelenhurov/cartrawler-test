import {Component, computed, inject} from '@angular/core';
import {ThemeService} from '../../core/services/theme';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    MatSlideToggle,
    RouterLink
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private theme = inject(ThemeService);
  isDark = computed(() => this.theme.theme() === 'dark');
  onToggle(checked: boolean) {
    this.theme.apply(checked ? 'dark' : 'light');
  }

}
