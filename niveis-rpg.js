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
if (poderInimigo <= 0) {
    console.log(`Conquista heroíca! ${nome} vence.`);
    experiencia += 100;
    combatesVencidos++
    console.log(`A lenda de ${nome} eleva.`);
} else {
    console.log("A batalha foi cansativa, mas eu sobrevivi para ter outra oportunidade de batalhar novamente!");
}

console.log("");
console.log("Fim do capítulo - Espere a nova etapa da aventura!");

// nível 03

//NOVOS ELEMENTOS PARA O CASTELO DOS ARRAYS 
// Inventário mágico 
let inventario = ["Lança de fogo", "Faca de diamantes", "Armadura de cristal"];
let aliados = ["Percy Jackson", "Tyson", "Thalia Grace"];
let inimigosEncontrados = ["Cronos", "Medusa", "Luke castellan"];
let salasCastelo = ["Biblioteca da sabedoria", "Jardim da reflexão", "Sala de honra"];
let tesouroColetado = [];

console.log("🏰 Annabeth Chase entra no castelo deslumbrante");
console.log("Após as minhas conquistas dos níveis anteriores, eu chego ao castelo deslumbrante...");
console.log("Inventário inicial: " + inventario.length + " itens mágicos");

// CAPÍTULO 1: 
console.log("");
console.log(" CAPÍTULO 1: Os Baús de poder do castelo");

// 3.5.1. Declaração e inicialização
let pocoesEncontradas = ["Recuperação Total", "Poção de velocidade", "Poção de força"];
let armadilhasAtiradas = []; 

// 3.5.2. Acesso e modificação de elementos
console.log("Quando estava caminhando pelo castelo deslumbrante, encontrei poções mágicas: " + pocoesEncontradas[0]);
console.log("As poções mágicas estavam todas completas: " + pocoesEncontradas.length);

// Modificando elemento específico
inventario[0] = "Poção de Iluminação"; 
console.log("Logo após, desenvolvi uma poção!");

// 3.5.3. Métodos de array fundamentais
inventario.push("Corda de vinculação"); // Adiciona no final
console.log("Adicionei essa corda para vincular e fixar criaturas mágicas! Inventário: " + inventario);

let itemRemovido = inventario.pop(); // Remove do final
console.log("Precisei tirar um item do meu inventário: " + itemRemovido);
console.log("Meu inventário atual está assim: " + inventario);

// CAPÍTULO 2: 
console.log("");
console.log("CAPÍTULO 2: Explorando a biblioteca da sabedoria");

console.log(" Comecei a exploração das " + salasCastelo.length + " salas de transformação...");

for (let i = 0; i < salasCastelo.length; i++) {
console.log("Sala " + (i + 1) + ": " + salasCastelo[i]);

// Lógica diferente para cada sala baseada no índice
if (i === 0) {
console.log("Encontrei textos mágicos!");
experiencia += 50;
} else if (i === 1) {
console.log("Livros excelentes permitem um poder mágico extraordinário!");
tesouroColetado.push("Sabedoria de magia");
} else {
console.log("Eu vejo mudanças de tempo ao meu redor!");
vidaAtual -= 10; // Pequeno dano temporal
}
}

console.log("A exploração está completa! XP: " + experiencia + " | Vida: " + vidaAtual);

// CAPÍTULO 3: 
console.log("");
console.log("CAPÍTULO 3: Convocando os aliados mágicos");

// Recrutando aliados com for tradicional
console.log("Chamei meus aliados para a luta final:");

for (let i = 0; i < aliados.length; i++) {
let aliado = aliados[i];
console.log("Aliado " + (i + 1) + ": " + aliado + " se junta à missão!");

// Cada posição no array determina habilidade especial
if (i === 0) { 
console.log("Como líder mágico, " + aliado + " multiplica o poder da equipe!");
ouro += 50;
} else if (i === 1) { 
console.log("Como defensor principal, " + aliado + " aumenta a força!");
vidaMaxima += 30;
} else { 
console.log("Como especialista, " + aliado + " desenvolve habilidades de combate!");
experiencia += 40;
}
}

console.log("A equipe está completa! Ouro: " + ouro + " | Vida máxima: " + vidaMaxima);

// CAPÍTULO 4: 
console.log("");
console.log("CAPÍTULO 4: Batalha épica no Castelo");

// Sistema de batalha usando arrays e for tradicional
let inimigosBatalha = ["Guardião da proteção", "Senhor dos tesouros", "Dragão da sabedoria"];
let danoRecebido = [];

console.log("Enfrentei" + inimigosBatalha.length + " inimigos épicos!");

// Batalha usando for tradicional para controle preciso
for (let i = 0; i < inimigosBatalha.length; i++) {
let inimigo = inimigosBatalha[i];
let dano = Math.floor(Math.random() * 30) + 10; 

console.log("Rodada " + (i + 1) + " - Enfrentando: " + inimigo);
console.log("Causei" + dano + " de dano!");

danoRecebido.push(dano); 

// Lógica especial para cada rodada baseada no índice
if (i === 0) {
console.log("Primeira vitória! Livros rasgados permitem bônus!");
tesouroColetado.push("Livros rasgados");
} else if (i === 1) {
console.log("Segunda batalha! As trevas acabam com a minha energia, sigo firme!");
vidaAtual -= 15;
} else {
console.log("Batalha final! O dragão desanima! Vitória épica alcançada!");
experiencia += 100;
tesouroColetado.push("Escama de fogo");
}
}

// Calculando estatísticas da batalha usando for tradicional
let danoTotal = 0;
for (let i = 0; i < danoRecebido.length; i++) {
danoTotal += danoRecebido[i];
console.log("Rodada " + (i + 1) + " - Dano: " + danoRecebido[i]);
}

console.log("O Dano total causado foi: " + danoTotal);
console.log("Os Tesouros coletados são: " + tesouroColetado.length + " itens épicos!");

// === EPÍLOGO:
console.log("");
console.log("EPÍLOGO: Eu conquistei o castelo");

// Estatísticas finais da jornada
console.log("Estatísticas Finais da Aventura:");
console.log("• Nível alcançado: " + nivel);
console.log("• Experiência total: " + experiencia);
console.log("• Vida restante: " + vidaAtual + "/" + vidaMaxima);
console.log("• Ouro acumulado: " + ouro);
console.log("• Itens no inventário: " + inventario.length);
console.log("• Aliados conquistados: " + aliados.length);
console.log("• Tesouros épicos: " + tesouroColetado.length);

// === ADICIONE SUAS 10+ LINHAS ÉPICAS DE CONTINUAÇÃO AQUI ===
console.log("");
console.log(" A LENDA CONTINUA...");
console.log("Após conquistar o Castelo deslumbrante, apareci transformada.");
console.log("Após cruzar as Terras perdidas, eu ergui minha armadura de ferro invisível contra as trevas. ");
console.log("O eco das batalhas que travei tocava como canções antigas no salões do tempo.");
console.log("Cada passo que dei na areia flamejante fo uma promessa da minha coragem inquebrável.");
console.log("Os inimigos que derrubei sussurravam em silêncio, lembrando-me de que a verdadeira força vem da jornada.");
console.log("Ao longe, avistei uma fortaleza de cristal que surgia no horizonte, guardiã de segredos esquecidos.");
console.log("marcas ancestrais brilhavam diante de mim, gritando para que eu fosse digna de decifrá-las. ");
console.log("No coração da noite, um portal do fogo abriu-se diante dos meus olhos, convidando-me para um desafio além da imaginação.");
console.log("Eu sabia que o destino do mundo não estava escrito - cabia a mim programá-lo, linha por linha.");
console.log("");
console.log("FIM DO NÍVEL 3 | AGUARDE FUTURAS AVENTURAS NA ACADEMIA DOS CÓDIGOS!");

// EXEMPLO DE DESAFIO EXTRA: Sistema de Raridade
let itensRaros = [];
let itensComuns = [];
                        
// Classificando itens por raridade usando loops clássicos
for (let i = 0; i < inventario.length; i++) {
        let item = inventario[i];
                            
if (item.includes("Suprema") || item.includes("Flamejante")) {
        itensRaros.push(item);
    } else { 
        itensComuns.push(item);
    }
}
                        
console.log("Itens Raros: " + itensRaros);
console.log("Itens Comuns: " + itensComuns);
                        