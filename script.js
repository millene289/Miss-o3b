const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você é um recruta recém-chegado à base de treinamento da Task Force. Durante o primeiro exercício sob chuva intensa, seu instrutor ordena que a sua esquadra suba uma colina íngreme sob fogo de simulação. O ritmo do grupo começa a cair. O que você faz?",
        alternativas: [
            {
                texto: "Toma a frente da linha, força o ritmo e puxa seus companheiros pelo exemplo direto.",
                afirmacao: "Sua determinação individual se destacou desde os primeiros minutos de instrução na Task Force."
            },
            {
                texto: "Permanece na retaguarda cobrindo os recrutas mais lentos e garantindo que ninguém fique para trás.",
                afirmacao: "Você demonstrou forte espírito de corpo e cuidado tático com a sua equipe logo no início."
            }
        ]
    },
    {
        enunciado: "Na primeira missão de infiltração noturna em território hostil, sua equipe detecta uma patrulha inimiga bloqueando a rota principal de extração. O tempo está acabando. Qual é a sua decisão?",
        alternativas: [
            {
                texto: "Sugerir um ataque de emboscada rápido para eliminar a ameaça e abrir o caminho à força.",
                afirmacao: "Apostou na agressividade tática e no confronto direto para resolver crises."
            },
            {
                texto: "Propor dar uma volta mais longa por um terreno pantanoso para evitar o contato e manter a furtividade.",
                afirmacao: "Preferiu a cautela e a furtividade, evitando riscos desnecessários à missão."
            }
        ]
    },
    {
        enunciado: "Dentro do complexo inimigo, você encontra um terminal com dados sigilosos. Uma alarme silencioso começa a piscar: a base será destruída em três minutos. Você pode baixar os arquivos ou evacuar imediatamente.",
        alternativas: [
            {
                texto: "Arrisca a vida para extrair os dados de inteligência antes de fugir.",
                afirmacao: "Aceitou correr riscos extremos em busca de informações cruciais para a inteligência militar."
            },
            {
                texto: "Prioriza a segurança do esquadrão e ordena a evacuação imediata do local.",
                afirmacao: "Manteve o foco na sobrevivência dos seus homens acima de qualquer objetivo secundário."
            }
        ]
    },
    {
        enunciado: "Durante a fuga, o capitão do esquadrão é atingido no braço e fica incapacitado de liderar. Com o cerco se fechando, os operadores olham para você em busca de ordens. Como assume o comando?",
        alternativas: [
            {
                texto: "Determina uma linha defensiva firme para repelir o avanço inimigo antes de recuar.",
                afirmacao: "Mostrou autoridade sob extrema pressão e capacidade de organizar defesas sólidas."
            },
            {
                texto: "Ordena uma retirada tática coordenada usando granadas de fumaça para cobrir a fuga.",
                afirmacao: "Demonstrou raciocínio rápido para desengajar do combate mantendo a integridade da unidade."
            }
        ]
    },
    {
        enunciado: "De volta à base, o alto comando da Task Force convoca você para a avaliação final de promoção a Soldado Operacional. Como você apresenta o relatório da sua primeira missão?",
        alternativas: [
            {
                texto: "Destaca a eficácia do cumprimento dos objetivos e a prontidão para operações de alto risco.",
                afirmacao: "Ao final da jornada, você foi oficialmente promovido a Soldado da Task Force, reconhecido pela bravura e postura de combate irrepreensível."
            },
            {
                texto: "Apresenta uma análise crítica dos erros cometidos e propõe novos protocolos de treinamento para a equipe.",
                afirmacao: "Sua liderança consciente e visão estratégica garantiram seu brevê de Soldado da Task Force, pronto para liderar futuras operações."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Relatório do Serviço de Inteligência...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();