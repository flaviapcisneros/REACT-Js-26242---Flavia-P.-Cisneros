// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

//⚠️Esto no deberia compartirse en un proyecto real
//📚En este proyecto educativo, por simplicidad para todos, lo utilizamos asi
//👉A futuro lo reemplazarían por variables de entorno y archivo .env😉
const firebaseConfig = {
apiKey: "AIzaSyDwWYoEf2VhVQ-FZ8ASrpVuDV2JbkDh1to",
  authDomain: "murder-drones-ece17.firebaseapp.com",
  projectId: "murder-drones-ece17",
  storageBucket: "murder-drones-ece17.firebasestorage.app",
  messagingSenderId: "917162175561",
  appId: "1:917162175561:web:b38e6299ff616c7127a398",
  measurementId: "G-R97CWY0KZR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth }; //expoto aca el authy del admin para importarlo dsp