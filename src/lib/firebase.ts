import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyBsrU6q30xFtcPA-nVy83OceT4WCU0F0us',
  authDomain: 'iwamad-chat-4bc2f.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-4bc2f-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-4bc2f',
  storageBucket: 'iwamad-chat-4bc2f.firebasestorage.app',
  messagingSenderId: '1025318926590',
  appId: '1:1025318926590:web:f57729b96d5c7135660daf',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });