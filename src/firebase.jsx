import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC37lxYOyipvs6pv-6yTlTRwLqb57sTn0I",
  authDomain: "medlocator-app-5f6e4.firebaseapp.com",
  projectId: "medlocator-app-5f6e4",
  storageBucket: "medlocator-app-5f6e4.firebasestorage.app",
  messagingSenderId: "279246839948",
  appId: "1:279246839948:web:f872a6bba36956feb79ba9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");
