import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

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

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: 'select_account',
});

const signInButton = document.getElementById('SignupButton');

signInButton.addEventListener('click', async (event) => {
  event.preventDefault();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const idToken = await user.getIdToken();

    await sendIdTokenToBackend(idToken);
    console.log('Successfully signed in with Google:', user);
  } catch (error) {
    // Handle Errors here.
    console.error('Error during Google sign-in:', error);
    const errorCode = error.code;
    const errorMessage = error.message;

    if (errorCode === 'auth/popup-closed-by-user') {
      alert(
        'The sign-in popup was closed before completing the sign-in. Please try again.'
      );
    } else if (errorCode === 'auth/cancelled-popup-request') {
      alert(
        'Another sign-in popup is already open. Please close it and try again.'
      );
    } else if (errorCode === 'auth/popup-blocked') {
      alert(
        'The sign-in popup was blocked by your browser. Please check the address bar for a "popup blocked" icon and allow popups for this site.'
      );
    } else {
      alert(`An error occurred during sign-in: ${errorMessage}`);
    }

    const credential = GoogleAuthProvider.credentialFromError(error);
    console.error({ errorCode, errorMessage, credential });
  }
});

async function sendIdTokenToBackend(idToken) {
  return fetch(`${backendURL}/auth/google`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ idToken: idToken }),
  })
    .then(async (response) => response.json())
    .then((result) => {
      console.log('Backend response:', result);
    })
    .catch((error) => {
      console.error('Error sending ID token to backend:', error);
    });
}
