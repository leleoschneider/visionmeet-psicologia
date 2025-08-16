
import { inject, Injectable } from '@angular/core';
import { Firebase } from '../firebase/firebase';
import {
  getFirestore,
  collection,
  query,
  getDocs,
  where,
  doc,
  getDoc,
  deleteDoc,
  addDoc,
  updateDoc,
  QuerySnapshot,
  DocumentData
} from 'firebase/firestore';
import bcrypt from 'bcryptjs';
import { Usuario } from '../cadastro/cadastro';
import { buffer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Autenticacao {

  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _COLLECTION = collection(this._DB, 'usuários');
  private _userTEMP = undefined;

  constructor() {}

  async autenticarLogin(email: string, senha: string): Promise<string> {
    try {
      
      const referenciaDoc = query(this._COLLECTION, where('email', '==', email));
      const userRef = await getDocs(referenciaDoc);

      if (userRef.empty) {
        throw new Error('email nao encontrado');
      }
      
      let user: Usuario = {};
      userRef.forEach(doc => user = doc.data())

      const senhaCorreta = await bcrypt.compare(senha, user.senha!);

      if (!senhaCorreta) {
        return 'Senha incorreta!';
      }
      return 'Login realizado com sucesso!';
    } catch (error) {
      console.error('Erro ao autenticar login:', error);
      return 'Erro interno ao autenticar';
    }
  }
  
}
