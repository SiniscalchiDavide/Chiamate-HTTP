import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-foo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './foo.component.html',
  styleUrls: ['./foo.component.css'],
})
export class FooComponent {
  data: any;                  
  loading: boolean = false;
  o!: Observable<Object>;

  constructor(public http: HttpClient) {}

  makeRequest(): void {
    this.loading = true;
    this.o = this.http.get('https://jsonplaceholder.typicode.com/posts/1');
    this.o.subscribe(this.getData);
  }


  getData = (d: Object) => {
    this.data = d;     
    this.loading = false;
  }

  makePost(): void {
    this.loading = true;
    
    const bodyData = JSON.stringify({
      body: 'bar',
      title: 'foo',
      userId: 1
    });

    this.http
      .post('https://jsonplaceholder.typicode.com/posts', bodyData)
      .subscribe(this.getData); 
  }
}