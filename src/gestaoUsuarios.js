// Preciso de uma função capaz de receber duas entradas: Login e Senha.
// Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.”,
// caso exista um usuário com login e senha iguais aos informados.
// Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.



const usuarios = [
    {
        nome: 'Julio',
        login: 'julio.lima',
        senha: '123456'
    },
    {
        nome: 'Aline',
        login: 'aline.benjamim',
        senha: '654321'
    },
    {
        nome: 'Reinaldo',
        login: 'reinaldo.filho',
        senha: '098762'
    }];

export function realizarlogin(login, senha) {

    let resultado = 'Usuário não encontrado.';

    usuarios.forEach(function (usuario) {
        if (usuario.login == login && usuario.senha == senha) {
            resultado = 'Logado com sucesso.';
        }
    });
    return resultado;
}
