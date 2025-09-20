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
const client_1 = __importDefault(require("./database/client"));
function testConnection() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const result = yield client_1.default.query('SELECT NOW()');
            console.log('Conectado com sucesso! Hora atual do banco:', result.rows[0]);
        }
        catch (error) {
            console.error('Erro ao conectar com o banco de dados:', error);
        }
        finally {
            yield client_1.default.end(); // encerra a conexão
        }
    });
}
testConnection();
