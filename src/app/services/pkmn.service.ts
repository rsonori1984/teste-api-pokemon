import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from 'rxjs';

@Injectable()
export class PkmnService {

  private urlAPIPkmn: string = 'https://pokeapi.co/api/v2/pokemon/'
  constructor(
    private http: HttpClient
  ) { }


  getPkmnData(idOrName: string): Observable<any> {
    return this.http.get(this.urlAPIPkmn+idOrName);
  }
}