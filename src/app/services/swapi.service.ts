import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SwapiService {

  private apiUrl = 'https://swapi.dev/api/people/';

  constructor(private http: HttpClient) {}

  getPeople() {
    return this.http.get<any>(this.apiUrl)
      .pipe(
        map(response => response.results) 
      );
  }
}