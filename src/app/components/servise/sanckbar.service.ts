import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SanckbarService {

  constructor(private _MarSnackbar: MatSnackBar) { }

  showSuccessmsg(msg:string){
    return this._MarSnackbar.open(msg,'close',{
      horizontalPosition:"center",
      verticalPosition:'bottom',
      duration:3000
    })
  }
}
