// Iniciar Firebase con la config de firebase.js
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Función para subir SOLO texto
function subir() {
  const textoInput = document.getElementById('texto');
  const texto = textoInput.value.trim();

  if (!texto || texto.length > 100) {
    alert('Escribe un texto (máx 100 letras).');
    return;
  }

  db.collection('mensajes').add({
    texto: texto,
    fecha: new Date()
  }).then(() => {
    alert('¡Texto guardado!');
    textoInput.value = '';
  }).catch(err => {
    console.error(err);
    alert('Ocurrió un error al guardar.');
  });
}

// Escuchar cambios en Firestore y mostrar la lista
db.collection('mensajes').orderBy('fecha', 'desc').onSnapshot(snapshot => {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';
  snapshot.forEach(doc => {
    const data = doc.data();
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<p>${data.texto}</p>`;
    lista.appendChild(div);
  });
});
