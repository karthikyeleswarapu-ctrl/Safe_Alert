import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

window.signup = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Account created successfully!");
  } catch (e) {
    alert(e.message);
  }
};

window.login = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e) {
    alert(e.message);
  }
};

window.logout = async function () {
    try {
        await signOut(auth);
        alert("Logged out successfully!");
    } catch (e) {
        alert(e.message);
    }
};

onAuthStateChanged(auth, async (user) => {

    if (user) {

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("app").style.display = "block";
      
              const uidBox = document.getElementById("myUID");

if (uidBox) {
    uidBox.innerText = user.uid;
}

        if (window.showContacts) await window.showContacts();
        if (window.showProfile) await window.showProfile();
        if (window.showHistory) await window.showHistory();
        if (window.showSafety) await window.showSafety();
        if (window.updateStats) await window.updateStats();

    } else {

        document.getElementById("loginPage").style.display = "flex";
        document.getElementById("app").style.display = "none";

    }

});
