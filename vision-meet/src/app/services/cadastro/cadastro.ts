import { inject, Injectable } from '@angular/core';
import { Firebase } from '../firebase/firebase';
import {
  getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc,
  DocumentReference, documentId, setDoc, where, query, or, arrayUnion
} from 'firebase/firestore';

export type Usuario = Partial<{
  conheceu: string;
  lnTeoricaOpcional: string | undefined;
  cnpj: string | undefined;
  lnTeoricaPrincipal: string | undefined;
  crp: string | undefined;
  tempExp: string | undefined;
  faculdade: string | undefined;
  anoForm: string | undefined;
  nome: string;
  email: string;
  cpf: string;
  dtnsc: string;
  genero: string;
  senha: string;
  confSenha: string;
  telefone: string;
  id: string;
  ofertas: Oferta[];

}>

export interface Oferta {
  id?: string;
  titulo: string;
  descricao: string;
  lnTeoricaPrincipal: string;
  lnTeoricaOpcional: string | undefined;
  publicoAlvo: string;
  disponibilidade: string;
  preco: number;
  usuarioId?: DocumentReference;
  criadaEm?: Date;

  supervisor?: Array<{
    nome: string;
    crp: string;
    estrelas: number;
    id: DocumentReference;
  }>;

  participantes?: Array<{
    id: string;
    nome: string;
  }>;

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

  async inserir(usuario: Usuario) {
    const userRef = doc(this._COLLECTION);
    const q = query(
      this._COLLECTION,
      or(
        where('email', '==', usuario?.email),
        where('cpf', '==', usuario?.cpf)
      )
    );

    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      throw new Error(
        `Usuario de email: ${usuario.email} ou cpf: ${usuario.cpf} já cadastrado, tente recuperar sua senha!`
      );
    }

    const usuarioComId: Usuario = {
      ...usuario,
      id: userRef.id,
      ofertas: []
    };

    await setDoc(userRef, usuarioComId);
    this.salvarUsuarioTemporario(usuarioComId);

    return `Usuário(a) ${usuario.nome} (${userRef.id}) adicionado com sucesso!`;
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

  salvarUsuarioTemporario(usuario: Usuario) {
    this._userTEMP = usuario;
  }

  getUsuarioTemporario(): Usuario | undefined {
    if (!this._userTEMP) {
      return undefined;
    }
    if (!this._userTEMP.id) {
      console.warn('Usuario temporario sem ID');
    }

    return this._userTEMP;
  }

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
    localStorage.removeItem('usuarioLogado');
    localStorage.clear();
    console.log(this._usuarioLogado);
  }

  async cadastrarOferta(usuario: Usuario, oferta: Oferta) {
  try {
    if (!usuario.id) {
      throw new Error('Usuário sem ID válido para vincular a oferta.');
    }

    const offerRef = doc(this._OFERTAS);
    const usuarioRef = doc(this._DB, 'usuarios', usuario.id); // referência do supervisor

    // oferta completa registrada na coleção global
    const ofertaComUsuario: Oferta = {
      ...oferta,
      usuarioId: usuarioRef, // DocumentReference do supervisor
      id: offerRef.id,
      criadaEm: new Date(),
      supervisor: [
        {
          nome: usuario.nome ?? "Supervisor sem nome",
          crp: usuario.crp ?? "Não informado",
          estrelas: 0,
          id: usuarioRef // DocumentReference do supervisor
        },
      ],
      participantes: [], // array vazio para receber DocumentReference dos participantes
    };

    await setDoc(offerRef, ofertaComUsuario);

    // oferta resumida para salvar dentro do usuário
    const ofertaResumida = {
      titulo: oferta.titulo,
      descricao: oferta.descricao,
      publicoAlvo: oferta.publicoAlvo,
      disponibilidade: oferta.disponibilidade,
      linhaTeorica: oferta.lnTeoricaPrincipal,
      criadaEm: new Date(),
      id: offerRef, // referência para a oferta completa
    };

    await updateDoc(usuarioRef, {
      ofertas: arrayUnion(ofertaResumida),
    });

    return `Oferta ${oferta.titulo} (${offerRef.id}) cadastrada com sucesso!`;
  } catch (erro) {
    console.error('Erro ao cadastrar oferta:', erro);
    throw erro;
  }
}

}
