const express = require('express');
const serverless = require('serverless-http');
const cors = require('cors');
const app = express();
const db = require('./db');

app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

const CANDY_STORE_MOCK = {
  data: [
    {
      id: 'c1',
      name: 'Combo Clásico',
      description: 'Canguil mediano + gaseosa mediana. La combinación perfecta para tu película.',
      price: 22.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🍿',
      category: 'combo',
    },
    {
      id: 'c2',
      name: 'Combo Familiar',
      description: 'Canguil jumbo + 2 gaseosas medianas. Ideal para compartir en familia.',
      price: 39.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🍿',
      category: 'combo',
    },
    {
      id: 'c3',
      name: 'Canguil Grande',
      description: 'Canguil salado o con mantequilla en tamaño grande. Crujiente y delicioso.',
      price: 14.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🍿',
      category: 'snack',
    },
    {
      id: 'c4',
      name: 'Nachos con Queso',
      description: 'Crujientes nachos acompañados de salsa de queso cheddar caliente.',
      price: 12.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🌮',
      category: 'snack',
    },
    {
      id: 'c5',
      name: 'Gaseosa Grande',
      description: 'Bebida gaseosa a elección en vaso grande. Pepsi, 7Up o Mirinda.',
      price: 9.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🥤',
      category: 'drink',
    },
    {
      id: 'c6',
      name: 'Agua Mineral',
      description: 'Agua San Luis en botella 625ml. Refrescante y natural.',
      price: 5.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=💧',
      category: 'drink',
    },
    {
      id: 'c7',
      name: 'Hot Dog',
      description: 'Salchicha en pan brioche con mostaza, kétchup y mayonesa.',
      price: 11.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🌭',
      category: 'snack',
    },
    {
      id: 'c8',
      name: 'Combo Pareja',
      description: '2 canguiles medianos + 2 gaseosas medianas. La cita perfecta.',
      price: 35.90,
      imageUrl: 'https://placehold.co/200x200/1a1a1a/ff2b2b?text=🍿',
      category: 'combo',
    },
  ],
}

// --- GET /api/premieres ---
app.get('/api/premieres', async (req, res) => {
  // Datos hardcoded como solicitaste
  const premieres = {
  data: [
    {
      id: '1',
      imageUrl: 'https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg',
      title: 'Deadpool & Wolverine',
      description:
        'Deadpool y Wolverine unen fuerzas en una aventura que cambiará el multiverso para siempre. La película más esperada del año con Hugh Jackman y Ryan Reynolds.',
      genre: 'Acción / Comedia',
      duration: '127 min',
      rating: '+18',
    },
    {
      id: '2',
      imageUrl: 'https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg',
      title: 'Inside Out 2',
      description:
        'Riley entra a la adolescencia y nuevas emociones irrumpen en la sede central, poniendo en peligro todo lo que las emociones originales construyeron.',
      genre: 'Animación / Familiar',
      duration: '100 min',
      rating: 'APT',
    },
    {
      id: '3',
      imageUrl: 'https://image.tmdb.org/t/p/w500/mBaXZ95R2OxueZhvQbcEWy2DqyO.jpg',
      title: 'A Quiet Place: Día Uno',
      description:
        'El origen de la invasión alienígena que dejó al mundo en silencio. Una nueva historia de supervivencia en la ciudad de Nueva York.',
      genre: 'Terror / Ciencia Ficción',
      duration: '99 min',
      rating: '+14',
    },
    {
      id: '4',
      imageUrl: 'https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg',
      title: 'Alien: Romulus',
      description:
        'Un grupo de colonizadores espaciales se enfrenta a la forma de vida más aterradora del universo mientras exploran una estación espacial abandonada.',
      genre: 'Terror / Ciencia Ficción',
      duration: '119 min',
      rating: 'M16',
    },
    {
      id: '5',
      imageUrl: 'https://image.tmdb.org/t/p/w500/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
      title: 'Moana 2',
      description:
        'Moana emprende una nueva y épica travesía hacia los mares lejanos de Oceanía, reuniendo a la antigua tripulación del mítico navegante Maui.',
      genre: 'Animación / Aventura',
      duration: '100 min',
      rating: 'APT',
    },
    {
      id: '6',
      imageUrl: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
      title: 'Gladiador 2',
      description:
        'La historia continúa décadas después del original. Un nuevo héroe debe luchar en el Coliseo Romano para salvar el Imperio.',
      genre: 'Acción / Drama',
      duration: '148 min',
      rating: '+14',
    },
  ],
};
  res.json(premieres);
});

// --- GET /api/candystore ---
app.get('/api/candystore', async (req, res) => {
  const products = CANDY_STORE_MOCK;
  res.json(products);
});

// --- POST /api/payu/payment ---
app.post('/api/payu/payment', async (req, res) => {
  const { cardNumber, expiry, cvv, email, name } = req.body;
  
  // Simulación de validación de pasarela
  if (!cardNumber || cardNumber.length < 16) {
    return res.status(400).json({ status: "REJECTED", message: "Tarjeta inválida" });
  }

  // Aquí normalmente llamarías al SDK de PayU
  res.json({ 
    status: "SUCCESS", 
    transactionId: `TRX-${Date.now()}`,
    message: "Pago procesado correctamente" 
  });
});

// --- POST /api/complete ---
app.post('/api/complete', async (req, res) => {
  const { email, nombres, dni, operationDate, transactionId } = req.body;

  try {
    const insertQuery = `INSERT INTO "Transaction"("transactionId", email, name, dni, "operationDate", "createdAt", "updatedAt", amount, status)
      VALUES($1,$2,$3,$4,$5, now(), now(), $6, $7) RETURNING *`;
    const values = [transactionId, email, nombres, dni, new Date(operationDate), 0, 'PENDING'];
    const { rows } = await db.query(insertQuery, values);
    res.status(201).json({ message: "Registro completado", data: rows[0], code: "0" });
  } catch (error) {
    res.status(500).json({ error: "Error al guardar la transacción", details: error.message });
  }
});

app.listen(3000, () => console.log("🔥 API local en puerto 3000"));

// Exportar para Serverless
module.exports.handler = serverless(app);

// Exportar app para pruebas unitarias
module.exports.app = app;


