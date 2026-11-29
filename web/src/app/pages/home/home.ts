import { Component, inject, OnInit, signal } from '@angular/core';
import { LivroModel } from '../../models/livro.model';
import { LivroService } from '../../service/livro.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  private livroService = inject(LivroService);

  livros = signal<LivroModel[]>([]);
  carregando = signal(true);
  erro = signal('');

  ngOnInit(): void {
    this.livroService.getLivros().subscribe({
      next: (lista) => {
        this.livros.set(lista);
        this.carregando.set(false);
      },
      error: (err) => {
        this.erro.set('Erro ao carregar livros: ' + err.message);
        this.carregando.set(false);
      }
    });
  }
}
