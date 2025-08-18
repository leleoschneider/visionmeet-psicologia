
import { inject, Injectable } from '@angular/core';
import { Firebase, } from '../firebase/firebase';
import { getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc, DocumentReference, documentId, setDoc, where, query, or} from 'firebase/firestore';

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

@Injectable({
  providedIn: 'root'
})

export class Cadastro {
  
  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _COLLECTION = collection(this._DB, 'usuários');
  private _userTEMP: Usuario | undefined;
  constructor () {}
  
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
      
      const referenciaDoc = doc(this._DB, 'usuários', id);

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
}


