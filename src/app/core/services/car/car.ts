import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {SearchResponse} from '../../../shared/models/api/cartrawler.api';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private http = inject(HttpClient);

  getAll(): Observable<SearchResponse> {
    return this.http.get<SearchResponse>(`https://ajaxgeo.cartrawler.com/ctabe/cars.json`);
  }

}
