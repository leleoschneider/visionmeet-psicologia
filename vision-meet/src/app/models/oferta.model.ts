export interface Oferta {
  id: number;
  titulo: string;
  tipo: string; 
  crp: string; 
  dataPublicacao: string; 
  descricao: string;
  tags: string[]; 
  autorNome: string;
  autorAvaliacao: number; 
  situacao: string;

}

export interface OfertaComAutor {
  id: number;
  autorNome: string;
  autorTitulo: string;
  autorImagemUrl: string;
  crp: string;
  descricao: string;
  tags: string[];
  dataPublicacao: string;
  titulo: string;
  tipo: string;
  autorAvaliacao: number;
}