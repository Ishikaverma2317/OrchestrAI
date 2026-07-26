// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY ,
  authDomain: "orchestrai-2ec75.firebaseapp.com",
  projectId: "orchestrai-2ec75",
  storageBucket: "orchestrai-2ec75.firebasestorage.app",
  messagingSenderId: "119819358522",
  appId: "1:119819358522:web:0f4d2f0da839ad924ec003"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app)
export const googleProvider =
  new GoogleAuthProvider();

export const githubProvider =
  new GithubAuthProvider();

  console.log("MODE:", import.meta.env.MODE);
console.log("API KEY:", import.meta.env.VITE_FIREBASE_API_KEY);
console.log("ALL ENV:", import.meta.env);
