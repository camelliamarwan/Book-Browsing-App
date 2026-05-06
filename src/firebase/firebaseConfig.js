import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";
//publich facing name for project: project-510977166932
const firebaseConfig = {
  apiKey: "AIzaSyBXJpzN_zri-cXUjoVVQQVtCr6T5ICLprg",
  authDomain: "book-library-772eb.firebaseapp.com",
  projectId: "book-library-772eb",
  storageBucket: "book-library-772eb.firebasestorage.app",
  messagingSenderId: "5109977166932",
  appId: "1:510977166932:web:0385fc833586c36775e7c1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();