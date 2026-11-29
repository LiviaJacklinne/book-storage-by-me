import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LivroModel } from '../models/livro.model';

@Injectable({
  providedIn: 'root',
})
export class LivroService {

  private http = inject(HttpClient);

  getLivros() {
    return this.http.get<LivroModel[]>('/api/livro');
  }

}
