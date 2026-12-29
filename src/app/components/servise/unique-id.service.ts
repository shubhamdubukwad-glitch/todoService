import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UniqueIdService {

  constructor() { }

  uniqueId ():string{
 return crypto.randomUUID()
  }
}
