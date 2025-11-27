import { Injectable } from '@angular/core';
import { initializeApp } from "firebase/app";

@Injectable({
  providedIn: 'root'
})
export class Firebase {
  private readonly _FIREBASE_CONFIG = {
  apiKey: "AIzaSyB-JxaaRJvzDUDH4YjejdPsHCdfH9KOB9k",
  authDomain: "bd-vision-meet.firebaseapp.com",
  projectId: "bd-vision-meet",
  storageBucket: "bd-vision-meet.firebasestorage.app",
  messagingSenderId: "571440729628",
  appId: "1:571440729628:web:0a4e026eedf1b18ffd99d9",
  measurementId: "G-N3N1MV4L2X"
  };
  private readonly _APP = initializeApp(this._FIREBASE_CONFIG);

  constructor() { }

  getConection(){
    return this._APP;
  }
  
}

