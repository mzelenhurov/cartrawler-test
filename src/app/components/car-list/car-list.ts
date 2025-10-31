import {Component, inject, OnInit} from '@angular/core';
import {Card} from '../../shared/components/card/card';
import {Store} from '@ngxs/store';
import {Router} from '@angular/router';
import {CarsState} from '../../store/cars/cars.state';
import {CarsActions} from '../../store/cars/cars.actions';
import Load = CarsActions.Load;
import {Legend} from '../../shared/ui/legend/legend';
import {MatFormField, MatLabel,} from '@angular/material/form-field';
import {MatOption, MatSelect, } from '@angular/material/select';

@Component({
  selector: 'app-car-list',
  imports: [
    Card,
    Legend,
    MatFormField,
    MatSelect,
    MatOption,
    MatLabel
  ],
  templateUrl: './car-list.html',
  styleUrl: './car-list.scss',
})
export class CarList implements OnInit {
  private store = inject(Store);
  private router = inject(Router);

  cars= this.store.selectSignal(CarsState.all)
  sortedCars  = this.store.selectSignal(CarsState.sorted);
  sortValue = 'price-asc'

  ngOnInit() {
    this.store.dispatch(Load)
}

  trip    = this.store.selectSignal(CarsState.rentalMeta);

  onSortChange(sort: string) {
    const [key, dir] = sort.split('-') as ['price'|'vendor'|'name','asc'|'desc'];
    this.sortValue = sort;
    this.store.dispatch(new CarsActions.SetSort(key, dir));
  }

}
