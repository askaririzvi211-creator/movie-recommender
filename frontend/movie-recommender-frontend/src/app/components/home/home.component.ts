import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/services/api.service';
import { debounceTime, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  movie = '';
  n = 10;
  suggestions: string[] = [];
  private searchSubject = new Subject<string>();

  constructor(private router: Router, private api: ApiService) {
    // Listen to typing and debounce
    this.searchSubject.pipe(
      debounceTime(300),
      switchMap((query) => this.api.searchMovies(query))
    ).subscribe((results: string[]) => this.suggestions = results);
  }

  onInputChange() {
    if (this.movie.trim()) {
      this.searchSubject.next(this.movie);
    } else {
      this.suggestions = [];
    }
  }

  search() {
    if (!this.movie.trim()) return;
    this.router.navigate(['/results'], { queryParams: { movie: this.movie, n: this.n } });
  }

  selectSuggestion(s: string) {
    this.movie = s;
    this.suggestions = [];
  }
}
