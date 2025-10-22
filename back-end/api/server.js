import express from 'express';
// import { artistArray } from '../../front-end/src/assets/database/artists.js';
// import { songsArray } from '../../front-end/src/assets/database/songs.js';
import cors from 'cors';
import { db } from './connect.js';

const app = express();
const PORT = 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/artists', async (req, res) => {
    res.json(await db.collection("artists").find().toArray());
});

app.get('/songs', async (req, res) => {
    res.json(await db.collection("songs").find().toArray());
});

app.listen(PORT, () => {
  console.log(`Servidor está rodando na porta ${PORT}`);
});
