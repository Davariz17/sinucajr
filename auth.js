
// auth.js
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { app } from './firebase.js';

const provider = new GoogleAuthProvider();
const auth = getAuth(app);

window.login = () => signInWithPopup(auth, provider);
window.logout = () => signOut(auth);

onAuthStateChanged(auth, (user) => {
  const adminEmail = "lucasdavariz012@gmail.com";
  if (user && user.email === adminEmail) {
    document.body.classList.add('admin');
  } else {
    document.body.classList.remove('admin');
  }
});
