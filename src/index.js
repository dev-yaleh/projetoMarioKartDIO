//Inicialização do jogo Mario Kart

//Criar as constantes dos jogadores, cada um com suas características e pontos iniciais
const player1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0,
};

const player2 = {
    nome: "Luigi",
    velocidade: 3, 
    manobrabilidade: 4,
    poder: 4,
    pontos: 0,
};
/*
const player2 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0,
};

const player3 = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0,
};

const player4 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};

const player5 = {
    nome: "Luigi",
    velocidade: 3, 
    manobrabilidade: 4,
    poder: 4,
    pontos: 0,
};
/*
const player6 = {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};
*/

// Função para rolar o dado
async function rollDice(){
    return Math.floor(Math.random() * 6) + 1; // Retorna um número entre 1 e 6 (apenas números inteiros)
}

// Função para sortear o tipo de bloco
async function getRandomBlock() {
    let random = Math.random();
    let result 

    switch (true) {
        case random < 0.33:
            result = "Reta";
            break;
        case random < 0.66:
            result = "Curva";
            break;
        default:
            result = "Confronto";
    }

    return result;
}

// Função para logar o resultado do dado e do teste de habilidade
async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

// Função para simular a corrida entre dois personagens
async function playRaceEngine(character1, character2) {

    for (let round = 1; round <= 5; round++) {
        console.log(`🏁🚨 Rodada ${round} começando...\n`);

        //sortear bloco de cada jogador
        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`);

        //rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        //calcular o resultado do teste de habilidade com base no tipo de bloco
        if(block === "Reta"){
            totalTestSkill1 = character1.velocidade + diceResult1;
            totalTestSkill2 = character2.velocidade + diceResult2;
       
            await logRollResult(character1.nome, "velocidade", diceResult1, character1.velocidade);
            await logRollResult(character2.nome, "velocidade", diceResult2, character2.velocidade);

        }

        if(block === "Curva"){
            totalTestSkill1 = character1.manobrabilidade + diceResult1;
            totalTestSkill2 = character2.manobrabilidade + diceResult2;

            await logRollResult(character1.nome, "manobrabilidade", diceResult1, character1.manobrabilidade);
            await logRollResult(character2.nome, "manobrabilidade", diceResult2, character2.manobrabilidade);
        }   

        if(block === "Confronto"){
            let powerResult1 = character1.poder + diceResult1;
            let powerResult2 = character2.poder + diceResult2;

            console.log(`${character1.nome} 🎲 confrontou com ${character2.nome}! 🥊`)

            await logRollResult(character1.nome, "poder", diceResult1, character1.poder);
            await logRollResult(character2.nome, "poder", diceResult2, character2.poder);

            /*Raciocinio Player 1 vence o confronto e tira um ponto do Player 2 COMPLETO:
            if(powerResult1 > powerResult2) {
                if(character2.pontos > 0) {
                console.log(`\n🏁🚨 ${character1.nome} venceu o confronto e marcou um ponto!\n`);
                character2.pontos--;
                }
            }*/
            //Raciocínio SIMPLIFICADO: Player 1 vence o confronto e tira um ponto do Player 2:
            if(powerResult1 > powerResult2 && character2.pontos > 0){
                character2.pontos--
                console.log(`\n🏁🚨 ${character1.nome} venceu o confronto e ${character2.nome} perdeu um ponto! 🐢\n`);
            }
          
            /*Raciocinio Player 2 vence o confronto e tira um ponto do Player 1 COMPLETO:
            if(powerResult2 > powerResult1) {
                if(character1.pontos > 0) {
                    console.log(`\n🏁🚨 ${character2.nome} venceu o confronto e marcou um ponto!\n`);
                    character1.pontos--;
                }
            }*/
            //Raciocínio SIMPLIFICADO: Player 2 vence o confronto e tira um ponto do Player 1:
            if(powerResult2 > powerResult1 && character1.pontos > 0) {
                character1.pontos--;
                console.log(`\n🏁🚨 ${character2.nome} venceu o confronto e ${character1.nome} perdeu um ponto! 🐢\n`);
            }
          

                /*Raciocinio de confronto empatado: COMPLETO
            if(powerResult1 === powerResult2) {
                console.log(`\n🏁🚨 Confronto empatado entre ${character1.nome} e ${character2.nome}!\n`);
            }
            */
           //Raciocínio SIMPLIFICADO: Confronto empatado:
           console.log(powerResult2 === powerResult1 
            ? `\n🏁🚨 Confronto empatado entre ${character1.nome} e ${character2.nome}. Nenhum ponto foi perdido!\n` 
            : "");
        }
        
        //comparar os resultados dos testes de habilidade e atribuir pontos
        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`\n🏁🚨 ${character1.nome} venceu a rodada ${round} e marcou um ponto!\n`);
            character1.pontos++;
        } else if (totalTestSkill2 > totalTestSkill1) {
            console.log(`\n🏁🚨 ${character2.nome} venceu a rodada ${round} e marcou um ponto!\n`);
            character2.pontos++;
        } else if (totalTestSkill1 === totalTestSkill2 && totalTestSkill1 !== 0 && totalTestSkill2 !== 0) {
            console.log(`\n🏁🚨 Rodada ${round} empatada!\n`);
        }

        console.log(`--------------------------------------------------\n`);

    }
}

// Função para declarar o vencedor ao final da corrida
async function declareWinner(character1, character2) {
    console.log(`🏁🚨 Corrida finalizada! 🏁🚨\n`);
    console.log(`${character1.nome}: ${character1.pontos} ponto(s).`);
    console.log(`${character2.nome}: ${character2.pontos} ponto(s).`);

    if (character1.pontos > character2.pontos) {
        console.log(`\n🏁🚨 ${character1.nome} é o vencedor! Parabéns! 🏆\n`);
    } else if (character2.pontos > character1.pontos) {
        console.log(`\n🏁🚨 ${character2.nome} é o vencedor! Parabéns! 🏆\n`);
    } else {
        console.log(`\n🏁🚨 A corrida terminou empatada! Ambos os jogadores são vencedores! 🏆\n`);
    }
}

// //função main = função de entrada do programa auto invocada
(async function main() { 
    console.log("\nBem-vindo ao Mario Kart!\n");// Mensagem de boas-vindas 

    console.log(
        `🏁🚨 Corrida entre ${player1.nome} e ${player2.nome} começando...\n`
    );

    await playRaceEngine(player1, player2);

    await declareWinner(player1, player2);

})()


