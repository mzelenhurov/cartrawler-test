export interface SearchResponseItem {
  VehAvailRSCore: VehAvailRSCore;
}

export interface VehAvailRSCore {
  VehRentalCore: VehRentalCore;
  VehVendorAvails: VendorAvail[];
}

export interface VehRentalCore {
  '@PickUpDateTime': string;
  '@ReturnDateTime': string;
  PickUpLocation: {
    '@Name': string
  };
  ReturnLocation: {
    '@Name': string
  };
}

export interface VendorAvail {
  Vendor: {
    '@Code': string;
    '@Name': string;
  };
  VehAvails: VehAvail[];
}

export interface VehAvail {
  '@Status': string;
  Vehicle: Vehicle;
  TotalCharge: TotalCharge;
}

export interface Vehicle {
  '@AirConditionInd': boolean;
  '@TransmissionType': string;
  '@FuelType': string;
  '@DriveType': string;
  '@PassengerQuantity': string;
  '@BaggageQuantity': string;
  '@Code': string;
  '@CodeContext': string;
  '@DoorCount': string;
  '@Size'?: string;
  VehMakeModel: {
    '@Name': string
  };
  PictureURL: string;
}

export interface TotalCharge {
  '@RateTotalAmount': string;
  '@EstimatedTotalAmount'?: string;
  '@CurrencyCode': string;
}

export type SearchResponse = SearchResponseItem[];
