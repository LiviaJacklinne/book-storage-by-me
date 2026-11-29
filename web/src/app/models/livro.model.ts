export interface LivroModel {
  id: number;
  titulo: string;
  autor: string;
  anoPublicacao: number | null;
  genero: 'FICCAO' | 'ROMANCE' | 'TERROR' | 'FANTASIA' | 'BIOGRAFIA';
  qtdDisponivel: number;
}