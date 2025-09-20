import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { loginRouter } from './routes/login';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/login', loginRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
