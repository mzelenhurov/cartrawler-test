import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {setInitialTheme} from './core/theme/init-theme.provider';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import {provideStates, provideStore} from '@ngxs/store';
import {CarsState} from './store/cars/cars.state';
import {provideHttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(),
    provideRouter(routes),
    provideAppInitializer(setInitialTheme), provideStore(
      [],
      provideStates([CarsState]),
 withNgxsReduxDevtoolsPlugin()),
  ]
};
