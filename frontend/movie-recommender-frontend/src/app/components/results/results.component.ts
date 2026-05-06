import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {
  movie = '';
  n = 10;
  loading = false;
  error = '';
  recommendations: any[] = [];

  constructor(private route: ActivatedRoute, private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.movie = params['movie'] || '';
      this.n = Number(params['n'] || 10);
      if (this.movie) this.fetch();
    });
  }

  fetch() {
    this.loading = true;
    this.error = '';
    this.recommendations = [];
    this.api.recommend(this.movie, this.n).subscribe({
      next: (res) => {
        this.loading = false;
        if (res && res.recommendations) {
          this.recommendations = res.recommendations;
        } else if (res.error) {
          this.error = res.error;
        }
      },
      error: (err) => {
        this.loading = false;
        if (err.error && err.error.error) this.error = err.error.error;
        else this.error = 'An error occurred contacting the backend.';
      }
    });
  }

  goBack() {
    this.router.navigate(['/']); // navigate back to home
  }
}
