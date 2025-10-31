import {Component, computed, inject} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Store} from '@ngxs/store';
import {CarsState} from '../../store/cars/cars.state';
import {CurrencyPipe, DatePipe, NgOptimizedImage} from '@angular/common';
import {Button} from '../../shared/ui/button/button';

const VENDOR_LOGO: Record<string, string> = {
  ALAMO: '/img/vendors/alamo.png',
  AVIS: '/img/vendors/avis.png',
  HERTZ: '/img/vendors/hertz.png',
};

@Component({
  selector: 'app-car-details',
  imports: [
    RouterLink,
    NgOptimizedImage,
    CurrencyPipe,
    Button,
    DatePipe
  ],
  templateUrl: './car-details.html',
  styleUrl: './car-details.scss',
})


export class CarDetails {

  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private router = inject(Router);

  id = computed(() => decodeURIComponent(this.route.snapshot.paramMap.get('id') || ''));
  car = computed(() => this.store.selectSnapshot(CarsState.byId(this.id())));
  trip = computed(() => this.store.selectSnapshot(CarsState.rentalMeta));

  logoUrl = computed(() => {
    const v = this.car()?.vendorName?.toUpperCase() ?? '';
    return VENDOR_LOGO[v] ?? '';
  });

}
