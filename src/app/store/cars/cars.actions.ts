export namespace CarsActions {

  export class Load {
    static readonly type = '[Cars] Load';
  }

  export class Clear {
    static readonly type = '[Cars] Clear';
  }

  export type SortKey = 'price' | 'vendor' | 'name';
  export type SortDir = 'asc' | 'desc';

  export class SetSort {
    static readonly type = '[Cars] Set Sort';
    constructor(public key: SortKey, public dir: SortDir) {}
  }
}
