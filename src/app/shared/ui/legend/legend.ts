import {Component,Input} from '@angular/core';
import {DatePipe} from '@angular/common';
import {RentalMeta} from '../../models/product.model';


@Component({
  selector: 'app-legend',
  imports: [
    DatePipe
  ],
  templateUrl: './legend.html',
  styleUrl: './legend.scss',
})
export class Legend {
  @Input() trip: RentalMeta | null | undefined = null;

}
