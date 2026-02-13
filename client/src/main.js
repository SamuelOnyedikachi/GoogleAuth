import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBeW4v-NX7zu1ULgQwhqipehfuDtqJx84s',
  authDomain: 'auth-22a4f.firebaseapp.com',
  projectId: 'auth-22a4f',
  storageBucket: 'auth-22a4f.firebasestorage.app',
  messagingSenderId: '531113676371',
  appId: '1:531113676371:web:850a273d7c4e49718b80a6',
  measurementId: 'G-XYJSNNEN79',
};

const app = initializeApp(firebaseConfig);

const backendURL = 'http://localhost:3000';

const auth = getAuth(app);

auth.useDeviceLanguage();

const provider = new GoogleAuthProvider(auth);

const signInButton = document.getElementById('SignupButton');

signInButton.addEventListener('click', async function(event){
  signInWithPopup(auth, provider)
    .then(async (result) => {
      const credentials = GoogleAuthProvider.credentialFromResult(result);
      const idToken = credentials.idToken;
      await sendIdTokenToBackend(idToken);
});
});

async function sendIdTokenToBackend(idToken) {
  fetch(`${backendURL}/auth/google`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({ idToken: idToken }),
  }).then(async (response)  =>  response.json())
  .then((result) => {
    console.log('Backend response:', result);
  })
  .catch((error) => {
    console.error('Error sending ID token to backend:', error);
  });
}