import { adicionarNovoContato } from "../src/gestaoDeContatos.js";
import assert from 'node:assert';

describe('Testes para  a função de Gestão de Contatos', () => {
    it('Testar a adição de novo contato', () => {
        const ultimoContatoAdicionado = adicionarNovoContato('Defesa Civil', 199);

        assert.deepEqual(
        {
            nome: 'Defesa Civil',
            telefone: 199
        }, 
        ultimoContatoAdicionado
    );
})


});