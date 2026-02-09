import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  blogImg1 = 'assets/img/3(1).png';
  blogImg2 = 'assets/img/3(2).png';
}
