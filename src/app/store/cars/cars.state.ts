import { Injectable, signal, computed, inject } from '@angular/core';
import {Action, createSelector, Selector, State, StateContext, StateToken} from '@ngxs/store';
import { CarsActions } from './cars.actions';
import { catchError, map, tap, throwError } from 'rxjs';
import { Car, RentalMeta } from '../../shared/models/product.model';
import { SearchResponse, VehAvailRSCore } from '../../shared/models/api/cartrawler.api';
import {CarService} from '../../core/services/car/car';

export interface CarsStateModel {
  entities: Record<string, Car>;
  ids: string[];
  loading: boolean;
  error?: string | null;
  rentalMeta: RentalMeta | null;
  sort: { key: 'price' | 'vendor' | 'name'; dir: 'asc' | 'desc' };

}

export const CARS_STATE_TOKEN = new StateToken<CarsStateModel>('cars');

@State<CarsStateModel>({
  name: CARS_STATE_TOKEN,
  defaults: {
    entities: {},
    ids: [],
    loading: false,
    error: null,
    rentalMeta: null,
    sort: { key: 'price', dir: 'asc' }
  }
})
@Injectable()
export class CarsState {
  private api = inject(CarService);

  @Selector([CARS_STATE_TOKEN]) static loading(s: CarsStateModel) {
    return s.loading;
  }
  @Selector([CARS_STATE_TOKEN]) static error(s: CarsStateModel)   {
    return s.error;
  }
  @Selector([CARS_STATE_TOKEN]) static all(s: CarsStateModel)     {
    return s.ids.map(id => s.entities[id]);
  }
  @Selector([CARS_STATE_TOKEN]) static rentalMeta(s: CarsStateModel):RentalMeta | null {
    return s.rentalMeta;
  }

  @Selector([CARS_STATE_TOKEN])
  static vendors(state: CarsStateModel): {
    code: string;
    name: string;
    count: number
  }[]
  {
    const acc = new Map<string, {
      code: string;
      name: string;
      count: number
    }>();
    for (const id of state.ids) {
      const cars = state.entities[id];
      const key = cars.vendorIdComposite;
      const item = acc.get(key) ?? { code: cars.vendorCode, name: cars.vendorName, count: 0 };
      item.count++; acc.set(key, item);
    }
    return [...acc.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  @Selector([CARS_STATE_TOKEN])
  static sorted(s: CarsStateModel): Car[] {
    const { key, dir } = s.sort;
    const mult = dir === 'asc' ? 1 : -1;

    const sorting = (A: Car, B: Car) => {
      let v = 0;
      switch (key) {
        case 'price':
          v = (A.price - B.price);
          break;
        case 'vendor':
          v = A.vendorName.localeCompare(B.vendorName) || A.name.localeCompare(B.name);
          break;
        case 'name':
          v = A.name.localeCompare(B.name) || A.vendorName.localeCompare(B.vendorName);
          break;
      }
      if (v === 0) {
        v = A.vendorName.localeCompare(B.vendorName) || A.name.localeCompare(B.name);
      }
      return v * mult;
    };
    return s.ids.map(id => s.entities[id]).sort(sorting);
  }

  static byId(id: string) {
    return createSelector([CarsState], (s: CarsStateModel) => s.entities[id] ?? null);
  }

  _state = signal<CarsStateModel>({ entities:{}, ids:[], loading:false, error:null, rentalMeta:null, sort: { key: 'price', dir: 'asc' } });

  @Action(CarsActions.Load)
  load(ctx: StateContext<CarsStateModel>, {}: CarsActions.Load) {
    ctx.patchState({ loading: true, error: null });
    return this.api.getAll().pipe(
      map(res => this.mapResponse(res)),
      tap(({ entities, ids, rentalMeta }) => {
        ctx.patchState({ entities, ids, loading: false, error: null, rentalMeta });
        this._state.set(ctx.getState());
      }),
      catchError(err => {
        const msg = err?.message || err?.statusText || 'Load failed';
        ctx.patchState({ loading: false, error: msg });
        this._state.set(ctx.getState());
        return throwError(() => err);
      })
    );
  }

  @Action(CarsActions.Clear)
  clear(ctx: StateContext<CarsStateModel>) {
    ctx.setState({ entities: {}, ids: [], loading: false, error: null, rentalMeta: null, sort: { key: 'price', dir: 'asc' } });
    this._state.set(ctx.getState());
  }

  @Action(CarsActions.SetSort)
  setSort(ctx: StateContext<CarsStateModel>, { key, dir }: CarsActions.SetSort) {
    ctx.patchState({ sort: { key, dir } });
  }

  private mapResponse(res: SearchResponse): {
    entities: Record<string, Car>, ids: string[], rentalMeta: RentalMeta | null
  } {
    const entities: Record<string, Car> = {};
    const ids: string[] = [];

    const vehAvail: VehAvailRSCore | undefined = res?.[0]?.VehAvailRSCore;
    const rentalMeta: RentalMeta | null = vehAvail ? {
      pickUpDateTime: vehAvail.VehRentalCore['@PickUpDateTime'],
      returnDateTime: vehAvail.VehRentalCore['@ReturnDateTime'],
      pickUpLocation: vehAvail.VehRentalCore.PickUpLocation['@Name'],
      returnLocation: vehAvail.VehRentalCore.ReturnLocation['@Name'],
    } : null;

    for (const item of res ?? []) {
      const core = item?.VehAvailRSCore;
      const vendorBlocks = core?.VehVendorAvails ?? [];
      for (const vb of vendorBlocks) {
        const vendorName = vb?.Vendor?.['@Name'] ?? '';
        const vendorCode = vb?.Vendor?.['@Code'] ?? '';
        const vendorIdComposite = `${vendorCode}|${vendorName}`;

        for (const rec of vb?.VehAvails ?? []) {
          const vehicle = rec.Vehicle;
          const total = rec.TotalCharge;
          const code = String(vehicle?.['@Code'] ?? '');
          const name = String(vehicle?.VehMakeModel?.['@Name'] ?? '');
          const id = `${vendorName}|${code}|${name}`;

          const car: Car = {
            id,
            vendorCode,
            vendorName,
            code,
            name,
            transmission: String(vehicle?.['@TransmissionType'] ?? ''),
            fuel: String(vehicle?.['@FuelType'] ?? ''),
            drive: String(vehicle?.['@DriveType'] ?? ''),
            passengers: String(vehicle?.['@PassengerQuantity'] ?? ''),
            baggage: String(vehicle?.['@BaggageQuantity'] ?? ''),
            doors: String(vehicle?.['@DoorCount'] ?? ''),
            airCondition: String(vehicle?.['@AirConditionInd'] ?? '').toLowerCase() === 'true',
            pictureUrl: String(vehicle?.PictureURL ?? ''),
            price: Number(total?.['@EstimatedTotalAmount'] ?? total?.['@RateTotalAmount'] ?? 0),
            currency: String(total?.['@CurrencyCode'] ?? ''),
            vendorIdComposite
          };

          if (!entities[id]) { entities[id] = car; ids.push(id); }
        }
      }
    }

    ids.sort((a, b) => {
      const A = entities[a], B = entities[b];
      return (A.price - B.price) || A.vendorName.localeCompare(B.vendorName) || A.name.localeCompare(B.name);
    });

    return { entities, ids, rentalMeta };
  }
}
