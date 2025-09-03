import { inject, Injectable } from '@angular/core';
import { Firebase } from '../firebase/firebase';
import {
  getFirestore,
  collection,
  query,
  getDocs,
  where,
  limit
} from 'firebase/firestore';
import bcrypt from 'bcryptjs';
import { Usuario } from '../cadastro/cadastro';

@Injectable({
  providedIn: 'root'
})
export class Autenticacao {
  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _COLLECTION = collection(this._DB, 'usuarios');

  constructor() {}

  async autenticarLogin(email: string, senha: string): Promise<Usuario | null> {
    try {
      const referenciaDoc = query(this._COLLECTION, where('email', '==', email), limit(1));
      const userRef = await getDocs(referenciaDoc);

      if (userRef.empty) {
        throw new Error('E-mail não encontrado');
      }

      const docSnap = userRef.docs[0];
      const userData = docSnap.data() as Usuario;

      // adiciona o id do documento
      const usuario: Usuario = {
        ...userData,
        id: docSnap.id,
      };

      // valida senha com bcrypt
      const senhaCorreta = await bcrypt.compare(senha, usuario.senha!);

      if (!senhaCorreta) {
        throw new Error('Senha incorreta');
      }

      return usuario;
    } catch (error) {
      console.error('Erro ao autenticar login:', error);
      return null;
    }
  }
}
