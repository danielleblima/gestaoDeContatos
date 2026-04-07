/*
Preciso de um sistema de gestão de contatos. Inicialmente quero ser capaz de listar todos os contatos previamento cadastrados 
na agenda.
São eles: policia com o telefone 190, bombeiros com o telefone 193 e SAMU com o telefone 192.
Exemplo de saída:
Contato: Policia / Telefone: 190
Contato: Bombeiros / Telefone: 193
Contato: SAMU / Telefone: 192

1. Entradas
- N/A

2. Processamento (o que o sistema deve fazer)
- Listar contatos já cadastrados mostrando Nome e Número de Telefone
- Colocar o contato no formato "Contato: [NOME] / Telefone: [TELEFONE]"

3. Saídas
- Lista com contatos (nome e número de telefone) 
*/

const contatos = [
        { 
            nome: 'Polícia',
            telefone: 190
        },
        { 
            nome: 'SAMU', 
            telefone: 192
        },
        { 
            nome: 'Bombeiros', 
            telefone: 193
        }
    ];

export function listarContatos() {
    

    const contatosFormatados = [];

    contatos.forEach(function(contato) {
        contatosFormatados.push(`Contato: ${contato.nome} / Telefone: ${contato.telefone}`);
    });

    return contatosFormatados;
}

/*
Preciso de uma função capaz de adicionar um novo contato na lista. 
Ela deve receber o nome e telefone e depois de adicionar deve retornar o ultimo contato 
registrado.
/*

. Entradas
- Nome do contato
- Telefone do contato

2. Processamento
- Adicionar o novo contato à lista de contatos
- Retornar o último contato adicionado

3. Saídas
- O último contato adicionado
*/

export function adicionarNovoContato(nomeDoContato, telefoneDoContato) {

    contatos.push({ 
        nome: nomeDoContato, 
        telefone: telefoneDoContato
    });

    return contatos.at(-1);
}