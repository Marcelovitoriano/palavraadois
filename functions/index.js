// Envia uma notificação para o celular do outro quando chega um recado novo.
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

// TROQUE pelo endereço do app no GitHub Pages (com a barra no final).
const APP_URL = "https://marcelovitoriano.github.io/palavraadois/";
// Mesma região em que vocês criaram o banco Firestore (São Paulo = southamerica-east1).
const REGIAO = "southamerica-east1";

initializeApp();

exports.avisarRecado = onDocumentCreated({ document: "recados/{id}", region: REGIAO }, async (event) => {
  const m = event.data && event.data.data();
  if (!m) return;
  const db = getFirestore();
  const usuarios = await db.collection("usuarios").get();
  const tokens = [], donos = [];
  usuarios.forEach((d) => {
    if (d.id === m.de) return;
    (d.data().tokens || []).forEach((t) => { tokens.push(t); donos.push(d.id); });
  });
  if (!tokens.length) return;

  const texto = m.texto ? (m.texto.length > 120 ? m.texto.slice(0, 117) + "…" : m.texto) : "Enviou uma foto";
  const res = await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title: (m.nome || "Seu amor") + " deixou um recado ♥", body: texto },
    webpush: {
      notification: { icon: APP_URL + "icons/icon-192.png", badge: APP_URL + "icons/icon-192.png" },
      fcmOptions: { link: APP_URL + "#recados" },
    },
  });

  // Remove aparelhos que não existem mais
  const invalidos = ["messaging/registration-token-not-registered", "messaging/invalid-registration-token", "messaging/invalid-argument"];
  await Promise.all(res.responses.map((r, i) =>
    !r.success && r.error && invalidos.includes(r.error.code)
      ? db.doc("usuarios/" + donos[i]).update({ tokens: FieldValue.arrayRemove(tokens[i]) }).catch(() => {})
      : null));
});
