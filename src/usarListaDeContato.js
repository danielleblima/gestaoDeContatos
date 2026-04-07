import { listarContatos, adicionarNovoContato } from './gestaoDeContatos.js';   

console.log(listarContatos());

adicionarNovoContato('Defesa Civil', 199);

console.log(listarContatos());