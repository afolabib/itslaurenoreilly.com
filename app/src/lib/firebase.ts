import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Freemi project — content is stored here and read by all client sites
const firebaseConfig = {
  apiKey: 'AIzaSyDZtNorF6DjHdyz20iz3vGfmkdpmfQq5Nk',
  authDomain: 'freemi-3f7c7.firebaseapp.com',
  projectId: 'freemi-3f7c7',
  storageBucket: 'freemi-3f7c7.firebasestorage.app',
  messagingSenderId: '595171619404',
  appId: '1:595171619404:web:freemi3f7c7',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
