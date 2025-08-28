import {initializeApp} from "firebase/app";
import {getAnalytics} from "firebase/analytics";
import {getFirestore} from "firebase/firestore";
const firebaseConfig={
  apiKey:"AIzaSyBOAqwqnUO2g-xh7y25goq-0L0UC55PFXo",
  authDomain:"dev-deakin-83cac.firebaseapp.com",
  projectId:"dev-deakin-83cac",
  storageBucket:"dev-deakin-83cac.firebasestorage.app",
  messagingSenderId:"922652010173",
  appId:"1:922652010173:web:f1c82784b7fe9babe779d4",
  measurementId:"G-E2M1K2K3C9"
};
const app=initializeApp(firebaseConfig);
const analytics=getAnalytics(app);
const db=getFirestore(app);
export {db};