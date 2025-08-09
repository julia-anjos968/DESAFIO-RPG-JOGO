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

// Nivel 02
let vidaMaxima = 100;
let manaAtual = 50;
let manaMaxima = 50;

// Novos atributos para batalha
let forca = 15;
let defesa = 10;
let agilidade = 12;
let combatesVencidos = 0;

//Estado atual da história
let localAtual = "Floresta da pedra azul";
let missaoAtual = "Achar tesouros e mistérios";

console.log(`Prólogo:Depois de práticar diversas formas de caças, fui batalhar em busca da missão ${missaoAtual} lá na ${localAtual} onde estou agora.`);

// Capítulo 1: 
console.log("Capítulo 1: O aviso dos Duendes");

// Verificação baseada no nível do personagem
if (nivel < 3) {
    console.log("Um duende o adverte: 'Você não tem arma suficiente para uma missão importante!'");
    console.log("Mas eu encontre uma arma no caminho e decidi prosseguir."); 
}

// Verificação de recursos especiais
if (ouro > 100) {
    console.log("Suas moedas se mexem no bolso, atraiu olhares diferentes...");
}

// Verificação de classe específica
if (classe === "Guerreira") {
    console.log(" A alma de guerreira que herdei da minha mãe...");
    
}

// Capítulo 2: 
console.log("Capítulo 2: Percorrendo a batalha");

if (ouro >= 50) {
    console.log("Com ouro suficiente, eu consigo melhorar meus equipamentos para a batalha!");
    forca += 7
    defesa += 5
    ouro-= 50;
    console.log(`A minha força e defesa aumentaram! O meu ouro restante é ${ouro}`);
} else {
    console.log("Não tenho a quantia de dinheiro o suficiente!");
    console.log("O obstaculo fortalece o espírito! Minha agilidade é +2");
    agilidade += 2;
}

if (xp >= 100) {
    console.log("A sabedoria acumulada se expressa! Eu me sinto mais poderosa e importante!");
    nivel++;
    experiencia = 0
    vidaAtual = vidaMaxima; // Vida restaurada
} else {
    console.log("Eu ainda procuro mais entendimento e habilidade...");
    console.log("Minha sabedoria atual: + experiencia + /100");
}

// Capítulo 3: A Batalha Decisiva
console.log("Capítulo 3: A batalha Decisiva");
let poderInimigo = 40;

if (vidaAtual <= 40) {
    console.log("Estou com pouca vida, então vou usar uma estratégia e estou desesperada!");
    console.log("Ataque final com toda a força que restou!");
    poderInimigo -= (forca * 2);
} else if (manaAtual >= 40 && classe === "Guerreira") {
    console.log("Eu dirijo todo o meu poder mágigo!");
    console.log("Magia arrasadora!");
    poderInimigo -= (forca + 15);
    manaAtual -= 30;
} else if (agilidade >= 22) {
    console.log("Com enorme agilidade, realizei um ataque infalível.");
    poderInimigo -= forca;
} else {
    console.log("Nessa batalha, a luta foi estratégica e bem planejada!");
    poderInimigo -= (forca / 2);
    vidaAtual += 16 
}

console.log(`Continuação da Jornada de ${nome}`);

// Prólogo - Conexão com nível 1
console.log(`Depois dos eventos do ${localAtual}, nossa heroína ${nome}`);
console.log(`da classe ${classe}, surpreende-se com uma nova etapa...`);

// Epílogo - Resultado final
if (poderInimigo <= 0) {"
    console.log(`Conquista heroíca! ${nome} vence.`);
    experiencia += 100;
    combatesVencidos++
    console.log(`A lenda de ${nome} eleva.`);
} else {
    console.log("A batalha foi cansativa, mas eu sobrevivi para ter outra oportunidade de batalhar novamente!");
}

console.log("");
console.log("Fim do capítulo - Espere a nova etapa da aventura!");