
import { inject, Injectable } from '@angular/core';
import { Firebase, } from '../firebase/firebase';
import { getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc} from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class Cadastro {
  
  private readonly _APP = inject(Firebase);
  private readonly _DB = getFirestore(this._APP.getConection());
  private readonly _COLLECTION = collection(this._DB, 'usuários');
  private _userTEMP = undefined;

  constructor () { }
  
  async inserir(usuario: any){
    const userRef = await addDoc(this._COLLECTION, usuario);

    return `Usuário(a) ${usuario.nome} (${userRef.id}) adicionado com sucesso!`
  }
  
  async finalizarCadastro(usuario: any){
    const userRef = doc(this._DB, "usuarios", usuario.id);
    console.log(userRef);
    await updateDoc(userRef, 
    {...usuario}
  );
  
  return `Usuário(a) ${usuario.nome} (${usuario.id}) cadastrado com sucesso!`
};

  salvarUsuarioTemporario(usuario: any){
    this._userTEMP = usuario;
  }

  getUsuarioTemporario(){
    const usuario = this._userTEMP;
    this._userTEMP = undefined;

    return usuario;
  }
}


