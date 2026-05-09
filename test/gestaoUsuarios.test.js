import { realizarlogin } from '../src/gestaoUsuarios.js';
import assert from 'node:assert';

describe('Validando função do login', () => { // => arrow function é igual a função, só que uma forma mais moderna de escrever
    it('Validando Login com sucesso, quando login e senha estiverem corretos', () => {
        // Arrange 
        const loginValido = 'reinaldo.filho';
        const senhaValida = '098762';
        const msgSucesso = 'Logado com sucesso.';

        // Act
        const retornoDaFuncao = realizarlogin(loginValido, senhaValida)

        // Assert
        assert.equal(retornoDaFuncao, msgSucesso)
    });
    it('Validando retorno de usuario não encontrado, quando a senha for errada', function () { // aqui usando a função em vez do arrow function, igual o de cima, pode usar os 2
        // Arrange 
        const loginInvalido = 'reinaldo.filho';
        const senhaInvalida = '098762123';
        const msgErro = 'Usuário não encontrado.';

        // Act
        const retornoDaFuncao = realizarlogin(loginInvalido, senhaInvalida)

        // Assert
        assert.equal(retornoDaFuncao, msgErro)
    });
}
);
