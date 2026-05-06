import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NgFor],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']  // ✅ fixed typo
})
export class AppComponent {
  title = 'movie-recommender-frontend';
    // LEFT SLIDER IMAGES
  leftImages = [
    'posters/p1.png',
    'posters/p2.png',
    'posters/p3.png',
    'posters/p4.png',
    'posters/p5.png',
    'posters/p6.png',
    'posters/p6.png',
    'posters/p5.png',
    'posters/p4.png',
    'posters/p3.png',
    'posters/p2.png',
    'posters/p1.png',
     'posters/p1.png',
  ];

  // RIGHT SLIDER IMAGES
  rightImages = [
    'posters/p6.png',
    'posters/p5.png',
    'posters/p4.png',
    'posters/p3.png',
    'posters/p2.png',
    'posters/p1.png',
     'posters/p1.png',
    'posters/p2.png',
    'posters/p3.png',
    'posters/p4.png',
    'posters/p5.png',
    'posters/p6.png',
    
  ];

  leftIndex = 0;
  rightIndex = 0;

  ngOnInit() {
    // Auto-slide LEFT slider
    setInterval(() => {
      this.leftIndex = (this.leftIndex + 1) % this.leftImages.length;
    }, 3000);

    // Auto-slide RIGHT slider
    setInterval(() => {
      this.rightIndex = (this.rightIndex + 1) % this.rightImages.length;
    }, 3000);
  }

  prevLeft() {
    this.leftIndex =
      (this.leftIndex - 1 + this.leftImages.length) % this.leftImages.length;
  }
  nextLeft() {
    this.leftIndex = (this.leftIndex + 1) % this.leftImages.length;
  }

  prevRight() {
    this.rightIndex =
      (this.rightIndex - 1 + this.rightImages.length) % this.rightImages.length;
  }
  nextRight() {
    this.rightIndex = (this.rightIndex + 1) % this.rightImages.length;
  }

 slogans = [
    "Experience Movies Like Never Before",
    "Feel the Drama. Live the Action.",
    "Where Stories Come Alive",
    "Your Next Favorite Film Awaits",
    "Escape Into Another World",
    "Cinematic Magic Starts Here"
  ];


}