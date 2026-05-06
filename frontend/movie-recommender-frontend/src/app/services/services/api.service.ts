import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';  // ✅ import map

@Injectable({ providedIn: 'root' })
export class ApiService {
  private BASE_URL = 'http://127.0.0.1:5000'; // Flask backend

  constructor(private http: HttpClient) {}

  recommend(movie: string, n: number = 10): Observable<any> {
    const params = new HttpParams().set('movie', movie).set('n', String(n));
    return this.http.get(`${this.BASE_URL}/recommend`, { params });
  }

  searchMovies(query: string): Observable<string[]> {
    if (!query.trim()) return of([]);
    return this.http
      .get<{ movies: string[] }>(`${this.BASE_URL}/movies`, { params: { q: query } })
      .pipe(map(res => res.movies)); // ✅ use map
  }
}
