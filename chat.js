
// chat.js
import { db } from './firebase.js';
import { collection, onSnapshot, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const mensagensRef = collection(db, "mensagens");

export function carregarMensagens(callback) {
  onSnapshot(mensagensRef, (snapshot) => {
    const dados = snapshot.docs.map(doc => doc.data());
    callback(dados);
  });
}

export async function enviarMensagem(nome, texto) {
  await addDoc(mensagensRef, {
    nome,
    texto,
    timestamp: serverTimestamp()
  });
}
