
import { inject, Injectable } from '@angular/core';
import { Firebase, } from '../firebase/firebase';
import { getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc} from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class Cadastro {
  
  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _COLLECTION = collection(this._DB, 'usuarios');

  constructor () { }
  
  async inserir(usuario: any){
    const userRef = await addDoc(this._COLLECTION, usuario);

    return `Usuário(a) ${usuario.nome} (${userRef.id}) adicionado com sucesso!`
  }
}
