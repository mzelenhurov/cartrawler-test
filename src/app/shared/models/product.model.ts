export interface Car {
  id: string;
  vendorCode: string;
  vendorName: string;
  code: string;
  name: string;
  transmission: string;
  fuel: string;
  drive: string;
  passengers: string;
  baggage: string;
  doors: string;
  airCondition: boolean;
  pictureUrl: string;
  price: number;
  currency: string;
  vendorIdComposite: string;
}

export interface RentalMeta {
  pickUpDateTime: string;
  returnDateTime: string;
  pickUpLocation: string;
  returnLocation: string;
}
