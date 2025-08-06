let nome = "Annabeth Chase";
let classe = "Guerreira";
let nivel = 16;
let vida = 100;
let ouro = 50;
let xp = 85;

console.log(`Olá! Eu sou ${nome}, da classe ${classe}, minha mãe é a deusa Atena, meu pai é o professor Frederick Chase e sou prima do semideus nórdico Magnus Chase.`);
console.log(`meu nível é ${nivel}, tenho ${vida} de vida, tenho ${ouro} de ouro e tenho ${xp} de experiência.`);

const NOME_ARMA = "Faca";
let danoBase = 60;
const NOME_ARMADURA = "Armadura de ferro invisível";
const DEFESA_BASE = 30;

console.log(`A arma que eu tenho é ${NOME_ARMA}, ela foi feita de bronze celestial e ganhei de presente do meu amigo Luke`);
console.log(`O dano base da minha faca é ${danoBase}`);
console.log(`A minha armadura é ${NOME_ARMADURA}`);
console.log(`E a defesa base é ${DEFESA_BASE}`);

xp += 150;
ouro += 30;
vida += 40;
danoBase *= 2;

console.log(`Comecei a práticar diversas formas de caças, possi agilidade e força. Com isso, tive ${xp} de experiência.`);
console.log(`Quando estava praticando as caças, fui ferida, comprei um remédio e fui curada, tenho ${ouro} de ouro.`);
console.log(`Com o remédio, me recuperei e agora estou com fantásticos ${vida} de vida.`);
console.log(`Com as práticas, minha faca estava desgastada, isso me prejudicou nas caças, entretanto necessitava ser consertada, consegui uma mágia assim que comprei uma bebida, que duplicava o dano da minha arma, agora está com ${danoBase}. `);

let ataqueTotal = nivel + danoBase;
let defesaTotal = danoBase + (nivel / 2);

console.log(`Após as práticas, bebida e mágia agora estou com ${ataqueTotal} de ataque total e ${defesaTotal} de defesa total.`);

let vidaSuficiente = vida > 70;
let ataqueForte = ataqueTotal > 60;
let nivelAvancado = nivel >= 10;
let podeEnfrentarGuardiao = vidaSuficiente && (ataqueForte || nivelAvancado);

console.log(`Será que eu tenho vida suficiente? ${vidaSuficiente}, tenho ataque forte? ${ataqueForte}, posso enfrentar o guardião? ${podeEnfrentarGuardiao}. Depois disso, eu vou procurar a minha primeira tarefa do dia, que eu chamo de batalha!. Após isso, vou em busca da floresta da pedra azul, no local tem tesouros e mistérios surpreendentes.`);
