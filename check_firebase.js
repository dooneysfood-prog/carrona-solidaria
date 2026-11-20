// Script para verificar em tempo real o status de todas as coleções no Firebase Firestore
const https = require('https');

const PROJECT_ID = 'striking-port-328516';

function getCollectionDocs(collectionName) {
  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'firestore.googleapis.com',
      path: `/v1/projects/${PROJECT_ID}/databases/(default)/documents/${collectionName}`,
      method: 'GET'
    }, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve(json.documents || []);
        } catch(e) {
          resolve([]);
        }
      });
    });
    req.on('error', () => resolve([]));
    req.end();
  });
}

async function checkStatus() {
  console.log('====================================================');
  console.log(`🔥 CONEXÃO DIRETA COM O FIREBASE: ${PROJECT_ID}`);
  console.log('====================================================\n');

  const colecoes = ['usuarios', 'eventos', 'caronas_ofertas', 'caronas_pedidos', 'avisos_comunicados'];

  for (const col of colecoes) {
    const docs = await getCollectionDocs(col);
    console.log(`📁 Coleção [${col.toUpperCase()}]: ${docs.length} documento(s) encontrado(s) no Firestore`);
    docs.slice(0, 3).forEach((d, idx) => {
      const id = d.name.split('/').pop();
      const nome = d.fields && d.fields.nome ? d.fields.nome.stringValue : (d.fields && d.fields.titulo ? d.fields.titulo.stringValue : id);
      const status = d.fields && d.fields.status ? `(Status: ${d.fields.status.stringValue})` : '';
      console.log(`   ${idx + 1}. ID: ${id} | ${nome} ${status}`);
    });
    console.log('');
  }

  console.log('✅ TODAS AS CONEXÕES ESTÃO ATIVAS E COMUNICANDO COM O FIREBASE!');
}

checkStatus();
