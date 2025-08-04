
// ranking.js
import { db } from './firebase.js';
import { collection, onSnapshot, addDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const rankingRef = collection(db, "ranking");

export function carregarRanking(callback) {
  onSnapshot(rankingRef, (snapshot) => {
    const dados = snapshot.docs.map(doc => doc.data());
    callback(dados);
  });
}

export async function adicionarJogador(nome, pontos) {
  await addDoc(rankingRef, { nome, pontos });
}
