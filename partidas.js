
// partidas.js
import { db } from './firebase.js';
import { collection, onSnapshot, addDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const partidasRef = collection(db, "partidas");

export function carregarPartidas(callback) {
  onSnapshot(partidasRef, (snapshot) => {
    const dados = snapshot.docs.map(doc => doc.data());
    callback(dados);
  });
}

export async function registrarPartida(jogador1, jogador2, vencedor) {
  await addDoc(partidasRef, { jogador1, jogador2, vencedor, data: new Date().toISOString() });
}
