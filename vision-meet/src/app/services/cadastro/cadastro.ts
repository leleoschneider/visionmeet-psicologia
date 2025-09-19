import { inject, Injectable } from '@angular/core';
import { Firebase } from '../firebase/firebase';
import {
  getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc, DocumentReference, documentId, setDoc, where, query, or
} from 'firebase/firestore';

export type Usuario = Partial <{

  conheceu: string;
  lnTeoricaOpcional: string | undefined ;
  cnpj: string | undefined ;
  lnTeoricaPrincipal: string | undefined ; 
  crp: string | undefined ;
  tempExp: string | undefined ;
  faculdade: string | undefined ;
  anoForm: string | undefined ;
  nome: string;
  email: string;
  cpf: string;
  dtnsc: string;
  genero: string;
  senha: string;
  confSenha: string;
  telefone: string;
  id: string;

}>


export interface Oferta {
  id?: string;
  titulo: string;
  descricao: string;
  preco: number;
  usuarioId?: string;
  criadaEm?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class Cadastro {
  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _USUARIOS = collection(this._DB, 'usuarios');
  private readonly _COLLECTION = collection(this._DB, 'usuarios');
  private readonly _OFERTAS = collection(this._DB, 'ofertas');
  private _userTEMP: Usuario | undefined;
  private _usuarioLogado: Usuario | undefined;

  constructor() {}
  
  async inserir(usuario: Usuario){
    
      const userRef = doc(this._COLLECTION);
      const q = query(this._COLLECTION, 
        or(
          where('email', '==', usuario?.email), 
          where('cpf', '==', usuario?.cpf)
        )
        );
      const snapshot = await getDocs(q);
      console.log(snapshot);
      if(!snapshot.empty){
        throw new Error(`Usuario de email: ${usuario.email} ou cpf: ${usuario.cpf} já cadastrado, tente recuperar sua senha!`);
      }
      const usuarioComId: Usuario = {
        ...usuario,
        id: userRef.id
      };
     
      await setDoc(userRef, usuarioComId);
      this.salvarUsuarioTemporario(usuarioComId);
  
      return `Usuário(a) ${usuario.nome} (${userRef.id}) adicionado com sucesso!`
    
  }

async atualizar(id: string, dados: Partial<Usuario>) {
    try {
      
      const referenciaDoc = doc(this._DB, 'usuarios', id);

      const dadosFiltrados = Object.fromEntries(
        Object.entries(dados).filter(([_, v]) => v !== undefined)
      );

      
      await updateDoc(referenciaDoc, dadosFiltrados);

      return `Usuário ${id} atualizado com sucesso!`;
    } catch (erro) {
      console.error('Erro ao atualizar usuário:', erro);
      throw erro;
    }
  }

salvarUsuarioTemporario(usuario:Usuario){
  this._userTEMP = usuario;
  };

  getUsuarioTemporario(): Usuario | undefined {
  if(!this._userTEMP) {
    return undefined
  }
  if(!this._userTEMP.id){
    console.warn('Usuario temporario sem ID')
  }
  
  return this._userTEMP;

    };
  salvarUsuarioLogado(usuario: Usuario) {
    this._usuarioLogado = usuario;
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
  }

  getUsuarioLogado(): Usuario | undefined {
    if (!this._usuarioLogado) {
      const data = localStorage.getItem('usuarioLogado');
      if (data) {
        this._usuarioLogado = JSON.parse(data);
      }
    }
    return this._usuarioLogado;
  }

  logout() {
    this._usuarioLogado = undefined;
    localStorage.removeItem('usuarioLogado'); // remove só o usuário
    // se quiser garantir limpeza total da sessão:
    localStorage.clear();
    console.log(this._usuarioLogado);
  }

  async cadastrarOferta(usuario: Usuario, oferta: Oferta) {
    try {
      if (!usuario.id) {
        throw new Error("Usuário sem ID válido para vincular a oferta.");
      }

      const offerRef = doc(this._OFERTAS);

      const ofertaComUsuario = {
        ...oferta,
        usuarioId: usuario.id,
        id: offerRef.id,
        criadaEm: new Date(),
      };

      await setDoc(offerRef, ofertaComUsuario);

      return `Oferta ${oferta.titulo} (${offerRef.id}) cadastrada com sucesso!`;
    } catch (erro) {
      console.error("Erro ao cadastrar oferta:", erro);
      throw erro;
    }
  }
}
