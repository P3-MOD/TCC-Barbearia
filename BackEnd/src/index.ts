import pool  from './database/client';
import cors from 'cors';
import express from 'express';
const app = express();
app.use(cors());

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Conectado com sucesso! Hora atual do banco:', result.rows[0]);
  } catch (error) {
    console.error('Erro ao conectar com o banco de dados:', error);
  } finally {
    await pool.end(); // encerra a conexão
  }
}

testConnection();
