"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginRouter = void 0;
const express_1 = __importDefault(require("express"));
// Update the import path if necessary, or ensure the file exists and exports 'pool'
const client_1 = __importDefault(require("../database/client"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
exports.loginRouter = express_1.default.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'chave_secreta';
exports.loginRouter.post('/', ((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, senha } = req.body;
    try {
        const result = yield client_1.default.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            res.status(401).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
            return;
        }
        const usuario = result.rows[0];
        const senhaCorreta = yield bcrypt_1.default.compare(senha, usuario.senha);
        if (!senhaCorreta) {
            res.status(401).json({ sucesso: false, mensagem: 'Senha incorreta' });
            return;
        }
        // Cria o token
        const token = jsonwebtoken_1.default.sign({ id: usuario.id, email: usuario.email }, JWT_SECRET, { expiresIn: '2h' });
        res.status(200).json({ sucesso: true, token, usuario: { id: usuario.id, email: usuario.email } });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ sucesso: false, mensagem: 'Erro no servidor' });
    }
})));
