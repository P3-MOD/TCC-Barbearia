import express, { Request, Response } from 'express';
import pool from '../database/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const loginRouter = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'chave_secreta';

loginRouter.post('/', (async (req: Request, res: Response): Promise<void> => {
  const { email, senha } = req.body;

  try {
    const result = await pool.query('SELECT * FROM USUARIOS WHERE USEREMAIL = $1', [email]);

    if (result.rows.length === 0) {
      res.status(401).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
      return;
    }

    const usuario = result.rows[0];
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

    if (!senhaCorreta) {
      res.status(401).json({ sucesso: false, mensagem: 'Senha incorreta' });
      return;
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({ sucesso: true, token, usuario: { id: usuario.id, email: usuario.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ sucesso: false, mensagem: 'Erro no servidor' });
  }
}) as express.RequestHandler);
