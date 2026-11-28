/**
 * IFC Quest — Guia Completo de Conteúdos (Base Edital IFC 2027 — Anexo III)
 * 34 tópicos completos cobrindo 100% das 4 áreas do conhecimento, com teoria,
 * fórmulas/regras, pegadinhas clássicas do IFC e recursos visuais (tabelas, gráficos, diagramas e linhas do tempo).
 */
window.IFC_STUDY_GUIDE = [
  // ==================== LINGUAGENS ====================
  {
    code: "L1",
    area: "Linguagens",
    title: "Gêneros Textuais e Interpretação",
    editalRef: "Anexo III — Linguagens, item 1",
    resumo: "É o tema mais cobrado de Língua Portuguesa no IFC. Avalia sua capacidade de identificar a função social, a estrutura e as características de diferentes gêneros (crônica, notícia, poema, charge, tirinha, fábula e texto legal), além de localizar informações explícitas e fazer inferências fiéis ao texto.",
    pontos: [
      "Crônica: texto curto em prosa sobre situações cotidianas, com tom reflexivo, bem-humorado ou poético.",
      "Notícia: gênero jornalístico informativo e objetivo (3ª pessoa), que responde o quê, quem, quando, onde e como.",
      "Poema: estruturado em versos e estrofes, com linguagem conotativa (figurada) e voz do eu lírico (não confundir com o autor).",
      "Charge e Tirinha: textos verbo-visuais — o humor ou a crítica social nasce da soma da imagem com a fala.",
      "Texto Legal (ex.: ECA): linguagem formal, impessoal, organizada em artigos e incisos, com verbos de valor obrigatório."
    ],
    pegadinhas: "Em questões de 'Segundo o texto', elimine alternativas com termos absolutos ('sempre', 'nunca', 'apenas', 'todos') ou que tragam conhecimento externo que o texto não afirmou.",
    visual: {
      type: "table",
      title: "Gêneros Textuais Mais Cobrados no IFC",
      headers: ["Gênero", "Finalidade Principal", "Marcas Típicas"],
      rows: [
        ["Crônica", "Refletir ou entreter a partir do cotidiano", "Prosa curta, linguagem acessível, tom pessoal"],
        ["Notícia", "Informar fato atual com objetividade", "3ª pessoa, dados, fontes, sem opinião direta"],
        ["Poema / Canção", "Expressar sentimentos e efeitos estéticos", "Versos, estrofes, eu lírico, sentido figurado"],
        ["Charge / Tirinha", "Criticar fatos sociais ou gerar humor", "Linguagem mista (imagem + texto), ironia"],
        ["Texto Legal", "Estabelecer direitos, deveres e regras", "Artigos, parágrafos, futuro com valor de ordem"]
      ]
    }
  },
  {
    code: "L2a",
    area: "Linguagens",
    title: "Morfossintaxe, Fonologia e Ortografia",
    editalRef: "Anexo III — Linguagens, item 2",
    resumo: "Tópico em forte alta nas provas recentes (2023–2025). Envolve classes de palavras (advérbios, adjetivos, verbos, pronomes), concordância nominal e verbal, pontuação (vírgula e travessão), uso dos quatro porquês, formação de palavras e fonologia (letras × fonemas e dígrafos).",
    pontos: [
      "Advérbios e locuções adverbiais: modificam verbos/adjetivos indicando lugar (Onde?), tempo (Quando?), modo (Como?), intensidade ou negação.",
      "Concordância: sempre localize o núcleo do sujeito antes de conjugar o verbo; em períodos longos, não concorde o verbo com termos intercalados.",
      "Regra de ouro da vírgula: NUNCA separe o sujeito do predicado nem o verbo do seu objeto direto.",
      "Fonologia: dígrafo = 2 letras com 1 único som (ch, lh, nh, rr, ss, qu, gu, sc, xc, vogal+m/n antes de consoante → menos fonemas que letras); 'x' com som de 'ks' (táxi) = 1 letra e 2 fonemas; 'h' inicial não tem som.",
      "Formação de palavras: prefixal (in+feliz), sufixal (mar+inho), parassintética (en+velh+ecer) e regressiva (pescar → a pesca)."
    ],
    pegadinhas: "Nos 4 porquês: 'por que' (pergunta ou 'pelo qual'), 'por quê' (fim de frase), 'porque' (explicação/'pois') e 'porquê' (substantivo com artigo: 'o porquê').",
    visual: {
      type: "table",
      title: "Guia Rápido dos Quatro Porquês + Fonologia",
      headers: ["Forma / Conceito", "Uso Correto", "Exemplo Prático"],
      rows: [
        ["por que", "Perguntas (início/meio) ou 'pelo qual'", "Por que você faltou? / O motivo por que lutei."],
        ["por quê", "Final de frase (antes de ?, ., !)", "Você não revisou por quê?"],
        ["porque", "Resposta, causa ou explicação (= pois)", "Acertei porque li o enunciado com calma."],
        ["porquê", "Substantivo (acompanhado de artigo)", "Explique o porquê da sua resposta."],
        ["Dígrafo (2L = 1F)", "ch, lh, nh, rr, ss, qu, gu, am/em...", "chuva (5 letras, 4 fonemas) | táxi (4L, 5F)"]
      ]
    }
  },
  {
    code: "L2b",
    area: "Linguagens",
    title: "Semântica, Conectivos e Figuras de Linguagem",
    editalRef: "Anexo III — Linguagens, item 2",
    resumo: "Cobra o valor lógico de conjunções e conectivos na reescrita de frases sem perda de sentido, sinonímia contextual, polissemia/ambiguidade e reconhecimento de figuras de linguagem em poemas, notícias e propagandas.",
    pontos: [
      "Conjunções adversativas (oposição): mas, porém, contudo, todavia, entretanto, no entanto.",
      "Conjunções concessivas (ressalva/obstáculo): embora, ainda que, mesmo que, apesar de que, conquanto.",
      "Conjunções conclusivas (consequência lógica): portanto, logo, por isso, assim, desse modo.",
      "Conjunções explicativas/causais: porque, pois, já que, visto que, uma vez que.",
      "Figuras clássicas: Metáfora (comparação implícita), Comparação (usa 'como'), Antítese (opostos: alto/baixo), Ironia (dizer o contrário) e Ambiguidade (duplo sentido, muito comum com 'seu/sua')."
    ],
    pegadinhas: "Não confunda adversativa ('mas') com concessiva ('embora') nem com conclusiva ('por isso' = 'portanto'). Sempre teste substituindo o conectivo na frase original!",
    visual: {
      type: "table",
      title: "Equivalência de Conectivos (Operadores Lógico-Discursivos)",
      headers: ["Ideia / Relação", "Conectivos Equivalentes", "Frase Modelo"],
      rows: [
        ["Oposição (Adversativa)", "mas, porém, contudo, todavia, entretanto", "Choveu forte, porém fomos à prova."],
        ["Concessão (Ressalva)", "embora, ainda que, mesmo que, conquanto", "Embora chovesse, fomos à prova."],
        ["Conclusão", "portanto, logo, por isso, assim", "Estudou muito, portanto foi aprovado."],
        ["Causa / Explicação", "porque, pois, já que, visto que", "Leve caneta preta, pois é obrigatória."],
        ["Adição", "e, nem, não só... mas também, além disso", "Lê bem e interpreta gráficos."]
      ]
    }
  },
  {
    code: "L3",
    area: "Linguagens",
    title: "Coesão, Intertextualidade e Argumentação",
    editalRef: "Anexo III — Linguagens, item 3",
    resumo: "Avalia como o texto constrói unidade de sentido (coesão referencial com pronomes e elipses), como dialoga com outras obras (intertextualidade) e quais estratégias persuasivas ou efeitos de sentido são produzidos pela escolha de palavras, tempos verbais e pontuação.",
    pontos: [
      "Coesão referencial (anáfora): pronomes (ele, isso, deles, o/a/lhe) retomam termos anteriores evitando repetição.",
      "Atenção ao masculino plural: 'deles' pode retomar um termo composto misturando feminino + masculino (ex.: 'as diversões e espetáculos públicos').",
      "Intertextualidade: diálogo explícito ou implícito entre dois textos (releitura, paródia, paráfrase, alusão). Releitura criativa com referência reconhecível NÃO é plágio!",
      "Efeitos de sentido: pontuação expressiva, diminutivos afetivos (carinho/humor, nem sempre pejorativos) e tempos verbais (futuro do presente em leis = obrigatoriedade)."
    ],
    pegadinhas: "O IFC adora cobrar a diferença entre intertextualidade criativa (paródia/releitura) e plágio, e perguntar exatamente qual termo anterior um pronome como 'isso', 'lhe' ou 'deles' retoma.",
    visual: {
      type: "table",
      title: "Mecanismos Textuais e Intertextualidade",
      headers: ["Recurso", "Definição", "Exemplo no IFC"],
      rows: [
        ["Coesão Anafórica", "Retomada de termo já citado por pronome", "'deles' → diversões e espetáculos (2019 Q07)"],
        ["Intertextualidade", "Diálogo entre texto novo e obra anterior", "Pepino Maluquinho × Menino Maluquinho (2025 Q07)"],
        ["Paródia / Releitura", "Recriação com humor ou atualização", "Quadrilha de Drummond × WhatsApp (2023 Q03)"],
        ["Intencionalidade", "Objetivo do autor (convencer, criticar, alertar)", "Anúncio Linha 180 contra violência (2023 Q08)"]
      ]
    }
  },
  {
    code: "L4",
    area: "Linguagens",
    title: "Variação e Preconceito Linguístico",
    editalRef: "Anexo III — Linguagens, item 4",
    resumo: "O português brasileiro não é único nem engessado: varia conforme a região, o grupo social, a época e a situação comunicativa. O IFC cobra a identificação dessas variedades e o combate ao preconceito linguístico.",
    pontos: [
      "Variação Regional (diatópica): diferenças geográficas (ex.: aipim / mandioca / macaxeira; falar caipira/rural).",
      "Variação Situacional (diafásica): grau de formalidade conforme o contexto (registro formal em entrevista/lei × registro coloquial/informal entre amigos, com gírias e diminutivos).",
      "Variação Social (diastrática): gírias de grupos jovens, jargões profissionais (médicos, jurídicos, TI).",
      "Variação Histórica (diacrônica): mudanças ao longo do tempo (vossa mercê → vosmecê → você).",
      "Preconceito linguístico: julgar uma variedade não padrão como 'errada' ou 'inferior'. Na linguística moderna, avalia-se a ADEQUAÇÃO ao contexto, nunca 'certo/errado' absoluto."
    ],
    pegadinhas: "Falas populares, gírias ou marcas da oralidade em músicas e tirinhas cumprem função expressiva e são adequadas àquele gênero — nunca marque que elas 'empobrecem a língua'.",
    visual: {
      type: "table",
      title: "Tipos de Variação Linguística",
      headers: ["Tipo", "Fator de Mudança", "Exemplo"],
      rows: [
        ["Regional (Diatópica)", "Lugar / Região", "Guri (Sul), Moleque (SE), Cabra (NE)"],
        ["Situacional (Diafásica)", "Contexto (Formal × Informal)", "'Prezado senhor' × 'E aí, cara, rolou um clima'"],
        ["Social (Diastrática)", "Grupo social / Profissão", "Jargão médico, gírias de internet"],
        ["Histórica (Diacrônica)", "Época / Tempo", "Pharmácia → Farmácia; Vossa mercê → Você"]
      ]
    }
  },

  // ==================== MATEMÁTICA ====================
  {
    code: "M1a",
    area: "Matemática",
    title: "Naturais e Inteiros (MMC, MDC, Sequências)",
    editalRef: "Anexo III — Matemática, item 1",
    resumo: "Reúne operações com números inteiros (incluindo negativos em temperaturas e datas a.C./d.C.), divisibilidade, fatoração em primos, MMC, MDC e identificação de padrões em sequências numéricas.",
    pontos: [
      "Números inteiros: variação de temperatura ou tempo = (Valor final − Valor inicial). Atenção: de 50 a.C. (−50) a 30 d.C. (+30), a diferença é 30 − (−50) = 80 anos!",
      "MMC (Mínimo Múltiplo Comum): resolve problemas de encontros periódicos ('voltam a coincidir juntos', ciclos de corredores, remédios, ônibus).",
      "MDC (Máximo Divisor Comum): resolve problemas de repartir/cortar em partes iguais do MAIOR tamanho possível sem sobras.",
      "Sequências numéricas: escreva sempre as diferenças entre termos vizinhos — padrões constantes (PA) ou alternados (+4, +10, +4, +10 — IFC 2019) aparecem logo na primeira linha."
    ],
    pegadinhas: "Quando um problema pergunta 'daqui a quantos minutos eles se encontrarão novamente na largada?', é SEMPRE MMC! Quando pede 'o maior comprimento igual para cortar tábuas sem sobra', é MDC.",
    visual: {
      type: "formula",
      title: "Quando usar MMC × MDC + Regra de Sinais",
      steps: [
        "MMC (Encontros / Ciclos): fature juntos até chegar em 1 e multiplique TODOS os fatores",
        "MDC (Dividir no maior tamanho igual): multiplique APENAS os fatores primos comuns",
        "Variação com inteiros: Δ = Final − Inicial  (ex.: +12 °C − (−5 °C) = +17 °C)"
      ],
      highlight: "Multiplicação/Divisão de sinais: iguais (+) | diferentes (−)"
    }
  },
  {
    code: "M1b",
    area: "Matemática",
    title: "Porcentagem, Razão, Proporção e Frações",
    editalRef: "Anexo III — Matemática, item 1",
    resumo: "É o conteúdo CAMPEÃO ABSOLUTO de Matemática no IFC (~30% da prova!). Abrange descontos e aumentos percentuais, valor anterior, juros simples, regra de três direta e inversa, escalas, frações e operações com decimais.",
    pontos: [
      "Fator de aumento de i%: multiplique por (1 + i/100). Ex.: aumento de 15% = × 1,15.",
      "Fator de desconto de i%: multiplique por (1 − i/100). Ex.: desconto de 20% = × 0,80.",
      "Atenção a aumentos/descontos sucessivos: +15% e depois −15% NÃO volta ao valor inicial (1,15 × 0,85 = 0,9775 → queda líquida de 2,25%!).",
      "Regra de três DIRETA (↑ ↑): multiplique em cruz. Regra de três INVERSA (↑ ↓, ex.: mais velocidade = menos tempo; mais pessoas = menos reais por pessoa): multiplique em linha reta!",
      "Juros Simples: J = C · i · t e Montante M = C + J (sempre deixe taxa i e tempo t na mesma unidade!)."
    ],
    pegadinhas: "Para achar o preço ANTIGO após um aumento de 20% que resultou em R$ 120, NÃO tire 20% de 120! Divida pelo fator: 120 ÷ 1,20 = R$ 100.",
    visual: {
      type: "formula",
      title: "Fórmulas Essenciais de Porcentagem e Proporção",
      steps: [
        "Porcentagem direta: p% de V = (p / 100) × V   |   Dica: 15% = 10% + metade de 10%",
        "Aumento de i%: Vf = Vi × (1 + i/100)   |   Desconto de i%: Vf = Vi × (1 − i/100)",
        "Juros Simples: J = C · i · t   |   Montante: M = C + J",
        "Escala Cartográfica: E = medida no desenho / medida real (na mesma unidade!)"
      ],
      highlight: "Direta (↑↑): multiplica em X  •  Inversa (↑↓): multiplica em linha reta!"
    }
  },
  {
    code: "M1c",
    area: "Matemática",
    title: "Reais, Potenciação, Radiciação e Expressões",
    editalRef: "Anexo III — Matemática, item 1",
    resumo: "Envolve ordem rigorosa das operações em expressões numéricas com parênteses, colchetes e chaves, propriedades das potências, radiciação e notação científica.",
    pontos: [
      "Ordem de resolução: 1º Parênteses ( ) → 2º Colchetes [ ] → 3º Chaves { }.",
      "Hierarquia das operações: 1º Potências e Raízes → 2º Multiplicação e Divisão (da esquerda para a direita) → 3º Soma e Subtração.",
      "Propriedades das potências (mesma base): produto soma expoentes (aᵐ·aⁿ = aᵐ⁺ⁿ); divisão subtrai expoentes (aᵐ÷aⁿ = aᵐ⁻ⁿ); potência de potência multiplica ((aᵐ)ⁿ = aᵐ·ⁿ).",
      "Expoente zero e negativo: a⁰ = 1 (para a ≠ 0); a⁻ⁿ = 1 / aⁿ (ex.: 2⁻³ = 1/8 = 0,125).",
      "Notação científica: N × 10ᵏ, sendo obrigatório 1 ≤ N < 10."
    ],
    pegadinhas: "Metade de 2²² NÃO é 2¹¹ nem 1²²! Metade = dividir por 2¹ ⇒ 2²² ÷ 2¹ = 2²²⁻¹ = 2²¹ (caiu exatamente assim no IFC 2018 e 2020!).",
    visual: {
      type: "formula",
      title: "Propriedades de Potenciação & Ordem das Operações",
      steps: [
        "Produto mesma base: aᵐ · aⁿ = aᵐ⁺ⁿ   |   Divisão: aᵐ ÷ aⁿ = aᵐ⁻ⁿ",
        "Exemplo IFC: metade de 2²² = 2²² ÷ 2¹ = 2²¹",
        "Expoente negativo: 2⁻⁵ = 1 / 2⁵ = 1 / 32 = 0,03125",
        "Ordem: ( ) → [ ] → { }   e   Potência/Raiz → ×/÷ → +/−"
      ],
      highlight: "Nunca faça soma/subtração fora de parênteses antes da multiplicação!"
    }
  },
  {
    code: "M2a",
    area: "Matemática",
    title: "Álgebra, Polinômios e Fatoração",
    editalRef: "Anexo III — Matemática, item 2",
    resumo: "Trabalha simplificação de expressões algébricas, operações com monômios e polinômios, produtos notáveis e fatoração para simplificar cálculos numéricos grandes ou expressões literais.",
    pontos: [
      "Quadrado da soma: (a + b)² = a² + 2ab + b² (NUNCA esqueça o termo do meio +2ab!).",
      "Quadrado da diferença: (a − b)² = a² − 2ab + b².",
      "Diferença de dois quadrados: a² − b² = (a + b)(a − b) — truque poderoso para contas como 2013² − 2012² = (2013 + 2012)(2013 − 2012) = 4025 × 1!",
      "Fator comum em evidência: ax + ay = a(x + y).",
      "Grau de um polinômio: é o maior expoente (ou soma de expoentes em cada termo) com coeficiente não nulo."
    ],
    pegadinhas: "O erro mais clássico de álgebra é escrever (a + b)² = a² + b². Sempre aplique a distributiva ou lembre do 'quadrado do 1º + 2× o 1º pelo 2º + quadrado do 2º'.",
    visual: {
      type: "formula",
      title: "Os 3 Produtos Notáveis que Resolvem Questões Rápido",
      steps: [
        "Quadrado da soma:      (a + b)² = a² + 2ab + b²",
        "Quadrado da diferença: (a − b)² = a² − 2ab + b²",
        "Diferença de quadrados: a² − b² = (a + b)·(a − b)",
        "Aplicação IFC 2013: 2013² − 2012² = (2013 + 2012)·(1) = 4025"
      ],
      highlight: "Fatorar transforma contas enormes em multiplicações instantâneas!"
    }
  },
  {
    code: "M2b",
    area: "Matemática",
    title: "Equações e Sistemas do 1º Grau",
    editalRef: "Anexo III — Matemática, item 2",
    resumo: "Em forte crescimento nas provas recentes (2023–2025). Consiste em traduzir situações-problema do cotidiano (compras na feira, idades, cédulas, salários) em equações ou sistemas lineares de duas incógnitas.",
    pontos: [
      "Tradução algébrica: 'o dobro' = 2x; 'a metade' = x/2; 'consecutivos' = x e x+1; 'excede em 5' = x + 5.",
      "Equação com frações: multiplique TODOS os termos pelo MMC dos denominadores para eliminar as frações de uma vez.",
      "Sistema 2×2 (Substituição): isole uma letra numa equação e substitua na outra.",
      "Sistema 2×2 (Adição): some ou subtraia as equações para cancelar uma variável.",
      "Atalho IFC (2025 Q09): quando os coeficientes são simétricos (3x + 2y = 27 e 2x + 3y = 25,5) e pedem x + y, basta SOMAR as duas equações: 5(x + y) = 52,5 ⇒ x + y = 10,5!"
    ],
    pegadinhas: "Depois de achar o valor de x, releia o comando para conferir se a pergunta pede x, y, a soma (x + y) ou a diferença!",
    visual: {
      type: "formula",
      title: "Resolvendo Sistemas do 1º Grau (Exemplo Real IFC 2025)",
      steps: [
        "Equação 1: 3t + 2a = 27,00   (3 kg tomate + 2 alfaces)",
        "Equação 2: 2t + 3a = 25,50   (2 kg tomate + 3 alfaces)",
        "Somando (1) + (2): 5t + 5a = 52,50  ⇒  5(t + a) = 52,50",
        "Dividindo por 5:   t + a = 52,50 ÷ 5 = 10,50"
      ],
      highlight: "1 kg de tomate + 1 pé de alface = R$ 10,50 (sem precisar achar cada um!)"
    }
  },
  {
    code: "M2c",
    area: "Matemática",
    title: "Equações do 2º Grau",
    editalRef: "Anexo III — Matemática, item 2",
    resumo: "Aparece tanto na forma direta (número de raízes reais, soma e produto) quanto aplicada a áreas de retângulos e problemas geométricos.",
    pontos: [
      "Forma geral: ax² + bx + c = 0 (com a ≠ 0). Identifique os coeficientes a, b e c COM SEUS SINAIS.",
      "Discriminante Δ = b² − 4ac: se Δ > 0 → 2 raízes reais distintas; se Δ = 0 → 1 raiz real dupla; se Δ < 0 → nenhuma raiz real.",
      "Fórmula de Bhaskara: x = (−b ± √Δ) / (2a).",
      "Relações de Girard (Soma e Produto): S = x₁ + x₂ = −b/a e P = x₁ · x₂ = c/a.",
      "Em problemas geométricos (lados, distâncias, tempo), descarte sempre as raízes negativas ou que zerem um lado!"
    ],
    pegadinhas: "Cuidado com o sinal de −4ac quando c é negativo: (−4)·(1)·(−18) = +72! E não esqueça de descartar raízes negativas em medidas geométricas.",
    visual: {
      type: "table",
      title: "Raio-X da Equação do 2º Grau (ax² + bx + c = 0)",
      headers: ["Valor de Δ = b² − 4ac", "Raízes Reais", "Parábola no Eixo x"],
      rows: [
        ["Δ > 0 (positivo)", "2 raízes reais diferentes (x₁ ≠ x₂)", "Corta o eixo x em 2 pontos"],
        ["Δ = 0 (zero)", "1 raiz real dupla (x₁ = x₂)", "Toca (tangencia) o eixo x em 1 ponto"],
        ["Δ < 0 (negativo)", "Nenhuma raiz real", "Não toca o eixo x"]
      ]
    }
  },
  {
    code: "M3a",
    area: "Matemática",
    title: "Unidades de Medida (L, m³, tempo)",
    editalRef: "Anexo III — Matemática, item 3",
    resumo: "Tema altamente recorrente em questões contextualizadas (conta de água da CASAN, volume de piscinas, duração de viagens e dias decimais). Dominar as conversões evita perder questões fáceis por distração.",
    pontos: [
      "Capacidade e Volume (OURO no IFC): 1 m³ = 1.000 Litros | 1 dm³ = 1 Litro | 1 Litro = 1.000 mL = 1.000 cm³.",
      "Comprimento: 1 km = 1.000 m | 1 m = 100 cm = 1.000 mm.",
      "Área (cada degrau vale ×100 ou ÷100): 1 m² = 10.000 cm² | 1 hectare (ha) = 10.000 m².",
      "Tempo (NÃO é base 10!): 1 dia = 24 h | 1 h = 60 min = 3.600 s | 1 min = 60 s.",
      "Como converter decimal de tempo (IFC 2025 Q10): 2,9 dias = 2 dias + (0,9 × 24 h) = 2 d + 21,6 h = 2 d + 21 h + (0,6 × 60 min) = 2d 21h 36min!"
    ],
    pegadinhas: "1,5 hora = 1h 30min (e NÃO 1h 50min!). Para transformar litros em m³, mova a vírgula 3 casas para a esquerda (divida por 1.000).",
    visual: {
      type: "table",
      title: "Tabela Definitiva de Conversões para o IFC",
      headers: ["Grandeza", "Relação Principal", "Regra Prática"],
      rows: [
        ["Volume ↔ Capacidade", "1 m³ = 1.000 L", "m³ → L (× 1.000) | L → m³ (÷ 1.000)"],
        ["Litros ↔ Mililitros", "1 L = 1.000 mL = 1.000 cm³", "L → mL (× 1.000)"],
        ["Tempo (Horas/Min)", "1 h = 60 min = 3.600 s", "Parte decimal de hora × 60 = minutos"],
        ["Tempo (Dias/Horas)", "1 dia = 24 horas", "Parte decimal de dia × 24 = horas"],
        ["Comprimento", "1 km = 1.000 m | 1 m = 100 cm", "km → m (× 1.000) | m → cm (× 100)"]
      ]
    }
  },
  {
    code: "M3b",
    area: "Matemática",
    title: "Geometria Plana e Pitágoras",
    editalRef: "Anexo III — Matemática, item 3",
    resumo: "2º tema mais cobrado em Matemática! Foca em áreas e perímetros (retângulo, quadrado, triângulo, círculo), classificação de triângulos, soma dos ângulos e aplicações práticas do Teorema de Pitágoras.",
    pontos: [
      "Perímetro = soma de todos os lados externos (contorno). Área = medida da superfície interna.",
      "Retângulo: A = b·h | Quadrado: A = L² | Triângulo: A = (b·h)/2 | Círculo: A = π·r² e Comprimento C = 2·π·r.",
      "Teorema de Pitágoras (somente em triângulo retângulo!): hipotenusa² = cateto₁² + cateto₂² (a² = b² + c²).",
      "Ternos pitagóricos que economizam tempo: (3, 4, 5), (6, 8, 10), (9, 12, 15) e (5, 12, 13).",
      "Triângulos: soma dos ângulos internos = 180°. Quanto aos lados: Equilátero (3 iguais, 60° cada), Isósceles (2 iguais), Escaleno (3 diferentes)."
    ],
    pegadinhas: "Não confunda raio (r) com diâmetro (d = 2r)! Se a questão der o diâmetro de um círculo, divida por 2 antes de calcular A = π·r².",
    visual: {
      type: "diagram",
      kind: "pitagoras",
      title: "Triângulo Retângulo — Teorema de Pitágoras (Terno Clássico 5-12-13)",
      params: { b: "5 cm", c: "12 cm", a: "13 cm (hipotenusa)" }
    }
  },
  {
    code: "M3c",
    area: "Matemática",
    title: "Geometria Espacial e Volumes",
    editalRef: "Anexo III — Matemática, item 3",
    resumo: "O Edital 2027 especifica exatamente três sólidos: cubo, paralelepípedo e cilindro — frequentemente combinados com conversão de m³ para litros (ex.: piscinas, caixas d'água e reservatórios).",
    pontos: [
      "Paralelepípedo (bloco retangular): V = comprimento × largura × altura (V = a · b · c).",
      "Cubo (todas as arestas iguais a 'a'): V = a³.",
      "Cilindro: V = Área da base × altura = π · r² · h.",
      "Passo final obrigatório: confira se a pergunta pede o volume em m³ ou em LITROS (multiplique m³ por 1.000!).",
      "Atenção às dimensões: coloque todas as medidas na MESMA unidade (ex.: tudo em metros) antes de multiplicar!"
    ],
    pegadinhas: "Se uma piscina mede 4 m × 2,5 m × 150 cm, converta 150 cm para 1,5 m ANTES de multiplicar: V = 4 × 2,5 × 1,5 = 15 m³ = 15.000 litros.",
    visual: {
      type: "diagram",
      kind: "paralelepipedo",
      title: "Volume do Paralelepípedo e Relação com Litros",
      params: { a: "comp. (a)", b: "larg. (b)", c: "alt. (c)", volume: "V = a · b · c" }
    }
  },
  {
    code: "M4",
    area: "Matemática",
    title: "Gráficos, Tabelas, Média e Probabilidade",
    editalRef: "Anexo III — Matemática, item 4",
    resumo: "Combina interpretação de dados visuais (gráficos de colunas, linhas e tabelas de campeonatos/população), cálculo de média aritmética, probabilidade simples e princípio multiplicativo da contagem.",
    pontos: [
      "Média Aritmética: soma de todos os valores dividida pela quantidade de elementos: M = (x₁ + x₂ + ... + xₙ) / n.",
      "Gráficos de linhas: trecho inclinado para cima = crescimento; para baixo = queda; horizontal = valor constante/estável.",
      "Probabilidade simples: P(E) = (nº de casos favoráveis) / (nº total de casos possíveis). Sempre entre 0 (0%) e 1 (100%).",
      "Princípio Multiplicativo da Contagem: multiplique a quantidade de opções de cada etapa independente (ex.: 4 camisas × 3 calças = 12 combinações; anagramas sem repetição = n!)."
    ],
    pegadinhas: "Em gráficos, leia sempre o título, os eixos e a UNIDADE (ex.: 'em milhares', 'em porcentagem'). E lembre: 25% de 24 horas = 1/4 × 24 = 6 horas!",
    visual: {
      type: "bar",
      title: "Exemplo Real (IFC 2025 Q08) — Distribuição do Dia (24h)",
      unit: "%",
      labels: ["Sono (≈8h)", "Estudo (6h = 1/4)", "Lazer (4,8h)", "Alimentação", "Outros"],
      values: [33, 25, 20, 12, 10],
      highlight: 1
    }
  },

  // ==================== CIÊNCIAS HUMANAS ====================
  {
    code: "H1",
    area: "Ciências Humanas",
    title: "Conceitos Gerais, Cartografia e Relevo",
    editalRef: "Anexo III — Ciências Humanas, item 1",
    resumo: "Abrange os conceitos básicos da Geografia (espaço geográfico, paisagem, lugar, território), cartografia (pontos cardeais, escalas, mapas e gráficos), dinâmica terrestre (placas tectônicas, bacias hidrográficas) e fontes históricas.",
    pontos: [
      "Orientação cartográfica: Rosa dos Ventos — Norte (N), Sul (S), Leste (L/E — onde o Sol nasce) e Oeste (O/W — onde se põe).",
      "Escala cartográfica: quanto MENOR o denominador (ex.: 1:10.000), MAIOR o nível de detalhes; quanto MAIOR o denominador (ex.: 1:50.000.000), menor o detalhe e maior a área abrangida.",
      "Placas tectônicas: limites convergentes (choque) formam cadeias de montanhas (ex.: Andes, Himalaia) e provocam terremotos/vulcões.",
      "Bacia hidrográfica: área drenada por um rio principal e seus afluentes, delimitada por divisores de água (pontos mais altos do relevo).",
      "Pirâmide etária: base larga = alta natalidade (país jovem); topo largo = alta expectativa de vida (envelhecimento populacional)."
    ],
    pegadinhas: "Não confunda 'escala grande' (muitos detalhes, ex.: mapa de um bairro 1:5.000) com 'escala pequena' (poucos detalhes, mapa-múndi 1:50.000.000)!",
    visual: {
      type: "table",
      title: "Conceitos Fundamentais da Geografia e História",
      headers: ["Conceito", "Significado Essencial"],
      rows: [
        ["Espaço Geográfico", "Espaço transformado e produzido pelo trabalho e relações humanas"],
        ["Paisagem", "Tudo aquilo que os sentidos (sobretudo a visão) percebem em um recorte"],
        ["Território", "Espaço delimitado por relações de poder e fronteiras"],
        ["Bacia Hidrográfica", "Conjunto de terras drenadas por um rio principal e seus afluentes"],
        ["Fontes Históricas", "Vestígios (escritos, orais, materiais, imagens) usados pelo historiador"]
      ]
    }
  },
  {
    code: "H2",
    area: "Ciências Humanas",
    title: "História e Geografia de Santa Catarina",
    editalRef: "Anexo III — Ciências Humanas, item 2",
    resumo: "Possui item exclusivo no Edital 2027! Cobra povos originários catarinenses, presença afrodescendente e imigração europeia, formação territorial, Guerra do Contestado, Revolução Farroupilha/República Juliana e aspectos econômicos/ambientais das regiões de SC.",
    pontos: [
      "Povos originários de SC: Guarani (litoral), Kaingang e Xokleng (planalto/interior) — historicamente perseguidos pelos 'bugreiros', hoje lutam pela demarcação de terras.",
      "Formação populacional: povos indígenas, africanos/afrodescendentes (presentes desde o período colonial e em comunidades quilombolas) e imigrantes europeus (açorianos no litoral, alemães no Vale do Itajaí/Norte, italianos no Sul e Oeste, poloneses/eslavos).",
      "República Juliana (1839): extensão da Revolução Farroupilha em Laguna/SC, com protagonismo de Anita Garibaldi e Giuseppe Garibaldi.",
      "Guerra do Contestado (1912–1916): conflito agrário, social e messiânico no Meio-Oeste/Planalto Norte (disputa de fronteira PR×SC, construção da ferrovia São Paulo–RS, expulsão de caboclos posseiros e atuação dos monges João Maria e José Maria).",
      "Geografia de SC: Mata Atlântica predominante (incluindo Mata de Araucárias no Planalto), clima subtropical, forte conurbação na Grande Florianópolis e economia diversificada (agroindústria no Oeste, têxtil/metal-mecânica no Vale e Norte, tecnologia e turismo no Litoral)."
    ],
    pegadinhas: "A Guerra do Contestado NÃO foi apenas religiosa: envolveu expulsão de camponeses pobres pela construtora da ferrovia (Brazil Railway) e pela madeireira Lumber, além de disputa territorial entre Paraná e Santa Catarina.",
    visual: {
      type: "timeline",
      title: "Marcos Históricos de Santa Catarina",
      events: [
        { year: "Antes 1500", label: "Povos Guarani, Kaingang e Xokleng habitam o território" },
        { year: "Séc. XVIII", label: "Imigração açoriana no litoral e trabalho escravizado" },
        { year: "1839", label: "República Juliana (Laguna) — Farroupilha e Anita Garibaldi" },
        { year: "Séc. XIX", label: "Colônias alemãs (Blumenau, Joinville) e italianas" },
        { year: "1912–1916", label: "Guerra do Contestado (Meio-Oeste e Planalto Norte)" }
      ]
    }
  },
  {
    code: "H3a",
    area: "Ciências Humanas",
    title: "Brasil Colônia, Império e Escravidão",
    editalRef: "Anexo III — Ciências Humanas, item 3",
    resumo: "Cobra o sistema colonial (Pacto Colonial e plantation), a violência estrutural do escravismo, o protagonismo e a resistência contínua de indígenas e afrodescendentes, as revoltas coloniais e regenciais, a Independência e o Brasil Monárquico.",
    pontos: [
      "Colônia de Exploração e Pacto Colonial: economia voltada para fora (plantation: latifúndio, monocultura de exportação e trabalho escravo) e exclusivo comercial metropolitano.",
      "Escravidão e Violência: sustentada pelo terror físico e psicológico cotidiano para desumanizar pessoas escravizadas — NUNCA houve 'escravidão branda' ou 'democracia racial'!",
      "Resistência Negra e Indígena: foi PERMANENTE desde o século XVI e assumiu formas diversas — fugas, revoltas, quilombos (ex.: Palmares), sabotagens, preservação cultural/religiosa e negociações cotidianas.",
      "Revoltas Coloniais: Inconfidência Mineira (1789 — elitista, contra a derrama) e Conjuração Baiana (1798 — popular, abolicionista e republicana).",
      "Império (1822–1889): Independência conservadora (manteve monarquia e escravidão), Período Regencial agitado (Cabanagem, Farroupilha, Sabinada, Balaiada) e Abolição tardia (Lei Áurea, 1888) sem políticas de inclusão."
    ],
    pegadinhas: "Elimine imediatamente qualquer alternativa que fale em 'escravidão branda no Brasil', 'passividade dos escravizados' ou que restrinja a resistência negra às vésperas de 1888.",
    visual: {
      type: "timeline",
      title: "Do Brasil Colônia à Abolição",
      events: [
        { year: "1500–1822", label: "Brasil Colônia: Pacto Colonial, plantation e escravismo" },
        { year: "1789 / 1798", label: "Inconfidência Mineira e Conjuração Baiana" },
        { year: "1822", label: "Independência do Brasil (1º Reinado — D. Pedro I)" },
        { year: "1831–1840", label: "Período Regencial: Farroupilha, Cabanagem, Balaiada" },
        { year: "1888", label: "Lei Áurea — fim formal da escravidão após intensa resistência" }
      ]
    }
  },
  {
    code: "H3b",
    area: "Ciências Humanas",
    title: "Brasil República",
    editalRef: "Anexo III — Ciências Humanas, item 3",
    resumo: "Abrange desde a Proclamação da República (1889) e a República Velha até a Era Vargas, a Ditadura Militar, a Redemocratização (Constituição de 1988) e a Era Neoliberal.",
    pontos: [
      "Proclamação da República (1889): disputa entre 3 projetos — Oligárquico (fazendeiros/federalismo), Militar (positivismo/centralização) e Democrático (camadas urbanas/ampliação do voto).",
      "República Velha (1889–1930): 'Política do Café com Leite' (SP e MG), coronelismo e voto de cabresto; entra em crise com a Quebra da Bolsa de 1929.",
      "Era Vargas (1930–1945): Governo Provisório, Constitucional e ditadura do Estado Novo (1937–45). Impulsionou a industrialização de base (CSN) e criou a CLT (direitos trabalhistas), com censura (DIP) e controle sindical.",
      "Ditadura Militar (1964–1985): Golpe de 64, atos institucionais — destaque máximo para o AI-5 (1968), que fechou o Congresso, suspendeu o habeas corpus, institucionalizou a censura e endureceu a repressão política.",
      "Redemocratização e Era Neoliberal: Diretas Já, Constituição Cidadã de 1988 e reformas neoliberais dos anos 1990 (privatizações, abertura comercial e redução do papel do Estado)."
    ],
    pegadinhas: "Os dois marcos mais cobrados pelo IFC em Brasil República são a Era Vargas (CLT + Estado Novo) e a Ditadura Militar (AI-5 + censura e resistência cultural).",
    visual: {
      type: "timeline",
      title: "Fases da República Brasileira",
      events: [
        { year: "1889–1930", label: "República Velha: Café com Leite e coronelismo" },
        { year: "1930–1945", label: "Era Vargas: Industrialização, CLT e Estado Novo" },
        { year: "1964–1985", label: "Ditadura Militar: AI-5 (1968), censura e resistência" },
        { year: "1988", label: "Redemocratização e Constituição Cidadã" },
        { year: "Anos 1990+", label: "Era Neoliberal: Plano Real, privatizações e abertura" }
      ]
    }
  },
  {
    code: "H3c",
    area: "Ciências Humanas",
    title: "Geografia do Brasil (Biomas, Urbanização, Campo)",
    editalRef: "Anexo III — Ciências Humanas, item 3",
    resumo: "Tema nº 1 de Ciências Humanas no IFC! Cobra em especial os 6 biomas brasileiros, as massas de ar/climas do Brasil, urbanização desigual (conurbação, áreas de risco), modernização do campo e dinâmica demográfica.",
    pontos: [
      "6 Biomas Brasileiros: Amazônia (maior bioma, equatorial úmido), Cerrado ('berço das águas', hotspot ameaçado pelo agronegócio), Caatinga (semiárido nordestino, exclusivo do Brasil), Mata Atlântica (hotspot, cobre SC, mais devastado), Pampa (campos do RS) e Pantanal (maior planície alagável).",
      "Massas de ar no Brasil: das 5 massas, 4 são ÚMIDAS (mEa, mTa, mPa oceânicas + mEc amazônica por evapotranspiração da floresta) e apenas 1 é SECA: mTc (Massa Tropical Continental, formada no Chaco).",
      "Urbanização acelerada (anos 1950–70): êxodo rural gerou metrópoles desiguais, conurbação (junção física de cidades, ex.: Grande Florianópolis), favelização e ocupação de áreas de risco (enchentes e deslizamentos).",
      "Agropecuária: diferencie produção TOTAL (maior no Centro-Oeste) de eficiência/produtividade (Produção ÷ Área plantada — muito alta no Sudeste e Sul)."
    ],
    pegadinhas: "A banca adora trocar características dos biomas (dizer que a Mata Atlântica é a maior, ou que o Pampa fica no Paraná) e testar se você sabe que a mEc é úmida mesmo sendo continental!",
    visual: {
      type: "table",
      title: "Os 6 Biomas Brasileiros — Resumo Essencial",
      headers: ["Bioma", "Clima / Região", "Destaque & Principal Ameaça"],
      rows: [
        ["Amazônia", "Equatorial (Norte)", "Maior bioma (~49%); rios voadores | Desmatamento e garimpo"],
        ["Cerrado", "Tropical (Centro-Oeste)", "'Berço das águas' e hotspot | Expansão agropecuária"],
        ["Caatinga", "Semiárido (Nordeste)", "Exclusivo do Brasil; vegetação xerófila | Desertificação"],
        ["Mata Atlântica", "Tropical/Subtropical (Litoral/SC)", "Hotspot mais devastado (<15% original) | Urbanização"],
        ["Pampa", "Subtropical (Sul do RS)", "Campos limpos (gramíneas) | Arenização e monocultura"],
        ["Pantanal", "Tropical (MT e MS)", "Maior planície alagável do mundo | Queimadas e assoreamento"]
      ]
    }
  },
  {
    code: "H4",
    area: "Ciências Humanas",
    title: "Globalização, Capitalismo e Desigualdade",
    editalRef: "Anexo III — Ciências Humanas, item 4",
    resumo: "2º tema mais cobrado em Humanas. Analisa a integração econômica/informacional do capitalismo globalizado, blocos econômicos, fluxos migratórios, desigualdade social e de gênero no trabalho e geopolítica ambiental.",
    pontos: [
      "Globalização: encurtamento relativo das distâncias via redes técnicas (internet, satélites, contêineres), mas com acesso desigual entre países ricos e periféricos.",
      "Blocos Econômicos: Mercosul (América do Sul), União Europeia (mercado comum + zona do euro), BRICS (cooperação de economias emergentes).",
      "Contradições: circulação livre de capitais e mercadorias contrasta com barreiras e xenofobia contra migrantes humanos, além da homogeneização cultural e da indústria cultural.",
      "Mundo do Trabalho: desigualdade salarial de gênero e raça, informalidade, precarização e invisibilização da pobreza.",
      "Crise Ambiental Global: Acordo de Paris (meta climática) e Dia da Sobrecarga da Terra (humanidade consome em menos de 1 ano o que o planeta leva 1 ano para repor)."
    ],
    pegadinhas: "A globalização NÃO eliminou desigualdades nem fronteiras para pessoas pobres — ela conecta rapidamente mercados e elites, mas frequentemente aprofunda disparidades socioespaciais.",
    visual: {
      type: "table",
      title: "Globalização: Integração × Contradições",
      headers: ["Dimensão", "Avanço / Integração", "Contradição / Crítica"],
      rows: [
        ["Econômica", "Blocos econômicos e multinacionais", "Concentração de renda e desemprego estrutural"],
        ["Cultural", "Troca instantânea de informações", "Homogeneização cultural e consumismo"],
        ["Migratória", "Turismo e mobilidade de executivos", "Muros, fronteiras rígidas e xenofobia"],
        ["Ambiental", "Acordos climáticos (Acordo de Paris)", "Sobrecarga da Terra e consumo insustentável"]
      ]
    }
  },
  {
    code: "H5a",
    area: "Ciências Humanas",
    title: "História Geral (Antiga à Rev. Francesa)",
    editalRef: "Anexo III — Ciências Humanas, item 5",
    resumo: "Cobra democracia na Grécia Antiga, Idade Média, Renascimento cultural, Reformas Religiosas, Grandes Navegações (pioneirismo português), Iluminismo, Revolução Francesa e Revolução Industrial.",
    pontos: [
      "Democracia Ateniense (Grécia Antiga): era DIRETA, porém EXCLUDENTE — participavam apenas homens livres adultos filhos de pais atenienses (mulheres, escravizados e estrangeiros ficavam fora!).",
      "Renascimento (séc. XIV–XVI): valorização da razão, da ciência e do ser humano (Humanismo e Antropocentrismo), contrastando com o teocentrismo medieval (ex.: Leonardo da Vinci).",
      "Pioneirismo Português nas Grandes Navegações: centralização política precoce (Revolução de Avis), posição geográfica favorável, desenvolvimento náutico (caravelas, astrolábio) e interesse burguês/estatal.",
      "Iluminismo (séc. XVIII): defesa da razão, liberdade de expressão, igualdade jurídica, divisão dos três poderes (Montesquieu) e crítica ao absolutismo.",
      "Revolução Francesa (1789): derrubou o Antigo Regime sob o lema 'Liberdade, Igualdade e Fraternidade' e promulgou a Declaração dos Direitos do Homem e do Cidadão."
    ],
    pegadinhas: "Atenção à democracia grega: apesar de inspirar a política moderna, NÃO era universal — a imensa maioria da população (mulheres, escravos, metecos) não era cidadã!",
    visual: {
      type: "timeline",
      title: "Da Antiguidade às Revoluções Burguesas",
      events: [
        { year: "Séc. V a.C.", label: "Democracia direta (e excludente) em Atenas" },
        { year: "Séc. XV–XVI", label: "Renascimento, Reformas e Grandes Navegações" },
        { year: "Séc. XVIII", label: "Iluminismo e 1ª Revolução Industrial (Inglaterra)" },
        { year: "1789", label: "Revolução Francesa e fim do Absolutismo" }
      ]
    }
  },
  {
    code: "H5b",
    area: "Ciências Humanas",
    title: "História Contemporânea (Guerras, Totalit., Guerra Fria)",
    editalRef: "Anexo III — Ciências Humanas, item 5",
    resumo: "3º tema mais cobrado em Ciências Humanas! Abrange Imperialismo e Partilha da África, 1ª Guerra Mundial, Revolução Russa, Crise de 1929, Totalitarismos (Nazismo e Fascismo), 2ª Guerra Mundial, Guerra Fria e Direitos Humanos.",
    pontos: [
      "Imperialismo / Partilha da África (Conferência de Berlim, 1884–85): potências europeias dividiram a África com fronteiras artificiais em 'linha reta', gerando conflitos étnicos até hoje.",
      "1ª Guerra Mundial (1914–1918): disputas imperialistas e nacionalismo; estopim = assassinato de Francisco Ferdinando (jun/1914); Guerra de Trincheiras e Revolução Russa (1917).",
      "Crise de 1929 (24/10/1929): quebra da Bolsa de Nova York encerra os 'Anos Loucos' nos EUA e espalha desemprego global (afetando o café no Brasil).",
      "Totalitarismos (Fascismo na Itália / Nazismo na Alemanha): extrema direita, anticomunismo, partido único, culto ao líder, militarismo, censura, Gestapo e campos de concentração (Holocausto).",
      "Guerra Fria (1947–1991): bipolaridade EUA (capitalismo/OTAN) × URSS (socialismo/Pacto de Varsóvia), corrida espacial e nuclear, guerras indiretas (Coreia, Vietnã) e Muro de Berlim (1961–1989)."
    ],
    pegadinhas: "O Nazismo NÃO era de esquerda apesar da palavra 'socialista' no nome do partido — era extrema direita anticomunista e militarista! E a Partilha da África ocorreu no século XIX, antes da Guerra Fria.",
    visual: {
      type: "timeline",
      title: "Linha do Tempo Essencial do Século XX",
      events: [
        { year: "1884–85", label: "Partilha da África (Berlim)" },
        { year: "1914–18", label: "1ª Guerra + Rev. Russa (1917)" },
        { year: "1929", label: "Crash da Bolsa de NY" },
        { year: "1939–45", label: "2ª Guerra + ONU (1945)" },
        { year: "1947–91", label: "Guerra Fria / Muro de Berlim" }
      ]
    }
  },

  // ==================== CIÊNCIAS DA NATUREZA ====================
  {
    code: "N1a",
    area: "Ciências da Natureza",
    title: "Mecânica e Unidades do SI",
    editalRef: "Anexo III — Ciências da Natureza, item 1.1",
    resumo: "2º tema mais cobrado em Ciências! Engloba velocidade média, conversão km/h ↔ m/s, Leis de Newton (especialmente Inércia), trabalho/potência mecânica, máquinas simples e unidades do Sistema Internacional (SI).",
    pontos: [
      "Velocidade Média: v = Δs / Δt (distância dividida pelo tempo). Para isolar o tempo: Δt = Δs / v.",
      "Conversão obrigatória: km/h → m/s (DIVIDA por 3,6) | m/s → km/h (MULTIPLIQUE por 3,6). Ex.: 72 km/h = 20 m/s.",
      "1ª Lei de Newton (Inércia): todo corpo tende a manter seu repouso ou movimento retilíneo uniforme se a força resultante for nula (explicação do cinto de segurança!).",
      "2ª Lei: F = m · a (Força em Newtons = massa em kg × aceleração em m/s²). 3ª Lei (Ação e Reação): forças de mesma intensidade, sentidos opostos, atuando em CORPOS DIFERENTES.",
      "Potência Mecânica: P = τ / Δt — quem faz o mesmo trabalho em menos tempo tem MAIOR potência! Unidades SI: metro (m), quilograma (kg), segundo (s), Newton (N), Kelvin (K)."
    ],
    pegadinhas: "Forças de ação e reação NUNCA se anulam porque atuam em corpos diferentes! E sempre confira se distância e tempo estão compatíveis (km com h; m com s).",
    visual: {
      type: "formula",
      title: "Fórmulas-Chave de Mecânica (Física)",
      steps: [
        "Velocidade Média: v = Δs / Δt   ⇒   Δs = v · Δt   |   Δt = Δs / v",
        "Conversão: km/h ──(÷ 3,6)──▶ m/s   |   m/s ──(× 3,6)──▶ km/h",
        "2ª Lei de Newton: F_R = m · a (N)   |   Potência: P = Trabalho / Δt (W)"
      ],
      highlight: "SI Oficial: Comprimento (m) • Massa (kg) • Tempo (s) • Força (N) • Temp. (K)"
    }
  },
  {
    code: "N1b",
    area: "Ciências da Natureza",
    title: "Termodinâmica e Fontes de Energia",
    editalRef: "Anexo III — Ciências da Natureza, item 1.2",
    resumo: "Trata das três formas de propagação de calor, equilíbrio térmico, isolantes térmicos, conservação/transformação de energia e classificação das fontes energéticas (renováveis × combustíveis fósseis).",
    pontos: [
      "Propagação de calor: Condução (sólidos, molécula a molécula), Convecção (fluidos: quente sobe, frio desce) e Irradiação (ondas eletromagnéticas — única que ocorre no vácuo, como a luz do Sol).",
      "Isolantes térmicos (isopor, caixa térmica, casaco): NÃO produzem calor nem frio — apenas retardam a troca de calor entre o corpo e o ambiente.",
      "Conservação de energia: energia não se cria do nada, apenas se transforma (ex.: motor a gasolina = química → mecânica; hidrelétrica = potencial/cinética da água → elétrica).",
      "Fontes Não Renováveis (combustíveis fósseis: petróleo, carvão mineral, gás natural): formados há milhões de anos, esgotáveis e emissores de CO₂.",
      "Fontes Renováveis: solar, eólica (ventos), hidrelétrica, biomassa/etanol (cana-de-açúcar) e maremotriz."
    ],
    pegadinhas: "Caixa térmica e agasalho NUNCA 'geram calor' — eles impedem que o calor saia rapidamente! E petróleo/carvão/gás natural são SEMPRE não renováveis.",
    visual: {
      type: "diagram",
      kind: "calor",
      title: "As 3 Formas de Propagação do Calor"
    }
  },
  {
    code: "N1c",
    area: "Ciências da Natureza",
    title: "Eletricidade e Circuitos",
    editalRef: "Anexo III — Ciências da Natureza, item 1.3",
    resumo: "Item explícito no Edital 2027! Envolve cálculo de consumo de energia elétrica em kWh (conta de luz), potência elétrica, circuitos em série × paralelo e uso consciente de energia.",
    pontos: [
      "Consumo de Energia Elétrica: E (kWh) = P (kW) × Δt (horas). Atenção: se a potência estiver em Watts (W), divida por 1.000 para passar para kW!",
      "Custo na conta de luz: multiplique o total de kWh pela tarifa em R$/kWh.",
      "Circuitos em SÉRIE: um único caminho para a corrente elétrica; se uma lâmpada queimar, todas as outras apagam.",
      "Circuitos em PARALELO: usado nas residências; cada aparelho/lâmpada recebe a mesma tensão (127 V ou 220 V) e funciona de modo independente.",
      "Uso consciente: aparelhos com resistência elétrica (chuveiro, ferro, secador, forno elétrico) são os maiores vilões do consumo — reduzir tempo de banho gera grande economia."
    ],
    pegadinhas: "Nunca multiplique Watts direto por horas para obter kWh sem dividir por 1.000! Ex.: 5.000 W = 5 kW.",
    visual: {
      type: "formula",
      title: "Cálculo de Consumo na Conta de Luz (kWh)",
      steps: [
        "1) Converta Watts para kW:  P (kW) = P (W) ÷ 1.000",
        "2) Calcule a energia:       E (kWh) = P (kW) × tempo (horas)",
        "Exemplo: Chuveiro 5.000 W (5 kW) × 0,5 h/dia × 30 dias = 75 kWh",
        "3) Custo: 75 kWh × R$ 0,80/kWh = R$ 60,00"
      ],
      highlight: "Residências usam circuito em PARALELO (aparelhos independentes)"
    }
  },
  {
    code: "N1d",
    area: "Ciências da Natureza",
    title: "Química e Matéria (Átomos, Estados, Reações)",
    editalRef: "Anexo III — Ciências da Natureza, item 1.4",
    resumo: "Conteúdo CAMPEÃO ABSOLUTO de Ciências da Natureza (~33% das questões!). Abrange densidade, estados físicos e mudanças de estado, modelos atômicos, partículas subatômicas, tabela periódica, misturas/separação e fenômenos físicos × reações químicas.",
    pontos: [
      "Fenômeno Físico × Químico: Físico não forma nova substância (derreter gelo, diluir, quebrar, ferver). Químico (reação) forma NOVAS substâncias (bolhas de gás, mudança de cor, ferrugem, combustão, fotossíntese).",
      "Densidade: d = m / V (g/cm³ ou g/mL). Mais denso afunda; menos denso flutua (o gelo tem d ≈ 0,92 g/cm³ < 1,0 da água líquida, por isso flutua!).",
      "Mudanças de estado: Fusão (S→L), Solidificação (L→S), Vaporização (L→G), Condensação (G→L, ex.: nuvens e orvalho), Sublimação (S↔G, ex.: geada = ressublimação). Em altitudes maiores, menor pressão = água ferve abaixo de 100 °C!",
      "Átomo: Núcleo = Prótons (p⁺, carga +) e Nêutrons (n⁰, carga 0); Eletrosfera = Elétrons (e⁻, carga −). Z = nº de prótons; Massa A = Z + N. Na Tabela Periódica, Períodos (linhas) = nº de camadas eletrônicas.",
      "Misturas: Homogênea = 1 fase (água + sal dissolvido); Heterogênea = 2+ fases (água + óleo, água + ferro). Separação: filtração/decantação (heterogêneas) × destilação/evaporação (homogêneas)."
    ],
    pegadinhas: "Fervura da água é fenômeno FÍSICO (continua sendo H₂O); já bolhas de CO₂ ao jogar vinagre na casca do ovo (CaCO₃) é REAÇÃO QUÍMICA!",
    visual: {
      type: "diagram",
      kind: "atomo",
      title: "Estrutura Atômica Fundamental (Modelo Rutherford-Bohr)"
    }
  },
  {
    code: "N2a",
    area: "Ciências da Natureza",
    title: "Citologia e Metabolismo (ATP, Fotossíntese)",
    editalRef: "Anexo III — Ciências da Natureza, item 2.1",
    resumo: "Tema em grande destaque nas provas mais recentes (2024 e 2025). Cobra a estrutura das células procarióticas e eucarióticas (animal × vegetal), divisão celular (mitose/meiose) e metabolismo energético (fotossíntese e respiração celular).",
    pontos: [
      "Célula Procariótica (Bactérias): unicelular, SEM núcleo organizado (DNA disperso no citoplasma) e sem organelas membranosas.",
      "Célula Eucariótica (Animais, Plantas, Fungos, Protozoários): possui núcleo organizado (carioteca) e organelas membranosas (mitocôndrias, retículo, Golgi).",
      "Exclusivo da Célula Vegetal: Parede celular (celulose), Cloroplastos (fotossíntese) e grande vacúolo central.",
      "Fotossíntese (Cloroplastos): CO₂ + H₂O + Luz → Glicose + O₂ (armazena energia na matéria orgânica).",
      "Respiração Celular (Mitocôndrias): Glicose + O₂ → CO₂ + H₂O + Energia (ATP — moeda energética celular).",
      "Divisão Celular: Mitose gera 2 células idênticas (crescimento/regeneração); Meiose gera 4 células com metade dos cromossomos (gametas)."
    ],
    pegadinhas: "Plantas fazem TANTO fotossíntese quanto respiração celular! Vitaminas não são combustíveis para produzir ATP (esse papel é da glicose/carboidratos).",
    visual: {
      type: "diagram",
      kind: "fotossintese",
      title: "Equações Complementares: Fotossíntese × Respiração Celular"
    }
  },
  {
    code: "N2b",
    area: "Ciências da Natureza",
    title: "Ecologia e Meio Ambiente",
    editalRef: "Anexo III — Ciências da Natureza, item 2.2",
    resumo: "Envolve cadeias alimentares, ecossistemas brasileiros, sustentabilidade, poluição, efeito estufa × aquecimento global, camada de ozônio e saberes ambientais indígenas e quilombolas.",
    pontos: [
      "Cadeia Alimentar: Produtores (plantas/algas — autótrofos) → Consumidores primários (herbívoros) → Consumidores secundários/terciários → Decompositores (fungos e bactérias reciclam nutrientes).",
      "Efeito Estufa × Aquecimento Global: o efeito estufa é NATURAL e mantém a Terra aquecida; o problema é sua INTENSIFICAÇÃO pela queima de combustíveis fósseis e desmatamento (emissão excessiva de CO₂ e CH₄).",
      "Camada de Ozônio (O₃): fica na estratosfera e filtra radiação ultravioleta (UV) nociva — destruída por gases CFCs (NÃO confundir com efeito estufa!).",
      "Mitigação: uso de biocombustíveis/energias renováveis, reflorestamento, reciclagem e valorização dos modos sustentáveis de povos indígenas e quilombolas."
    ],
    pegadinhas: "Não confunda Camada de Ozônio (proteção contra raios UV, afetada por CFCs) com Efeito Estufa/Aquecimento Global (retenção de calor, agravada por CO₂ e metano)!",
    visual: {
      type: "table",
      title: "Diferenças Essenciais em Problemas Ambientais",
      headers: ["Fenômeno", "Gases Envolvidos", "Consequência Principal"],
      rows: [
        ["Aquecimento Global", "CO₂, CH₄ (metano), N₂O", "Elevação da temperatura média, derretimento de geleiras"],
        ["Destruição do Ozônio", "CFCs (clorofluorcarbonetos)", "Maior incidência de raios UV (câncer de pele)"],
        ["Chuva Ácida", "SO₂ e óxidos de nitrogênio (NOₓ)", "Acidificação de rios/solos e corrosão de monumentos"]
      ]
    }
  },
  {
    code: "N2c",
    area: "Ciências da Natureza",
    title: "Genética e Biotecnologia",
    editalRef: "Anexo III — Ciências da Natureza, item 2.3",
    resumo: "Item explícito no Edital 2027! Cobre conceitos básicos de DNA, genes, cromossomos, 1ª Lei de Mendel (cruzamentos e Quadro de Punnett), dominância/recessividade e aplicações/bioética da biotecnologia.",
    pontos: [
      "Genótipo × Fenótipo: Genótipo é a carga genética (ex.: AA, Aa, aa); Fenótipo é a característica observável (genótipo + ambiente, ex.: cor dos olhos, altura).",
      "Homozigoto × Heterozigoto: Homozigoto tem alelos iguais (AA ou aa); Heterozigoto tem alelos diferentes (Aa).",
      "1ª Lei de Mendel (Segregação): cada característica é condicionada por um par de fatores (alelos) que se separam na formação dos gametas.",
      "Cruzamento clássico Aa × Aa: gera 25% AA, 50% Aa e 25% aa → 75% manifestam o caráter dominante (A_) e 25% o recessivo (aa) — proporção fenotípica 3 : 1.",
      "Biotecnologia: transgênicos (OGMs), insulina recombinante, vacinas de RNA, clonagem e debates bioéticos/socioambientais."
    ],
    pegadinhas: "Um alelo recessivo (a) só se manifesta no fenótipo em dose dupla (aa). Pais com característica dominante (Aa × Aa) PODEM ter um filho com característica recessiva (aa — 25% de chance)!",
    visual: {
      type: "diagram",
      kind: "punnett",
      title: "Quadro de Punnett — 1ª Lei de Mendel (Aa × Aa)"
    }
  },
  {
    code: "N2d",
    area: "Ciências da Natureza",
    title: "Seres Vivos e Reinos",
    editalRef: "Anexo III — Ciências da Natureza, item 2.4",
    resumo: "Avalia as características gerais, classificação taxonômica e importância ecológica/médica dos principais grupos de seres vivos: bactérias, protozoários/algas, fungos, vegetais e animais.",
    pontos: [
      "Reino Monera (Bactérias e Cianobactérias): unicelulares e PROCARIONTES. Importantes na decomposição, flora intestinal e produção de alimentos; causam doenças tratadas com antibióticos.",
      "Reino Protista (Protozoários e Algas): eucariontes. Protozoários são unicelulares heterótrofos (ex.: Trypanosoma — Chagas); algas são autótrofas fotossintetizantes.",
      "Reino Fungi (Fungos — cogumelos, leveduras, mofos): eucariontes HETERÓTROFOS (não fazem fotossíntese!). Decompositores vitais; o fungo Penicillium produz o antibiótico penicilina (IFC 2025 Q24).",
      "Reino Plantae (Vegetais): pluricelulares, eucariontes, autótrofos (fotossíntese). Órgãos: raiz (absorção), caule (sustentação/transporte), folha (fotossíntese), flor/fruto/semente (reprodução).",
      "Reino Animalia: pluricelulares, eucariontes, heterótrofos. Taxonomia em ordem decrescente: Reino → Filo → Classe → Ordem → Família → Gênero → Espécie."
    ],
    pegadinhas: "Fungos NÃO são plantas e NÃO fazem fotossíntese! E vírus NÃO entram nos 5 reinos clássicos por serem acelulares.",
    visual: {
      type: "diagram",
      kind: "celula",
      title: "Base da Classificação: Procariontes × Eucariontes"
    }
  },
  {
    code: "N2e",
    area: "Ciências da Natureza",
    title: "Corpo Humano, Saúde, Vírus e ISTs",
    editalRef: "Anexo III — Ciências da Natureza, item 2.5",
    resumo: "3º tema mais cobrado em Ciências! Engloba sistemas fisiológicos (digestório, circulatório, reprodutor, visão), ação de vacinas, doenças virais e arboviroses (Aedes aegypti), métodos contraceptivos e prevenção de ISTs.",
    pontos: [
      "Vírus: seres ACELULARES e parasitas intracelulares obrigatórios. Principais viroses cobradas: Dengue, Zika, Chikungunya, Febre Amarela, Sarampo, Covid-19, HIV/AIDS, Hepatite, Raiva.",
      "Vacina × Soro × Antibiótico: Vacina = prevenção (estimula produção própria de anticorpos e memória imunológica); Soro = tratamento rápido com anticorpos prontos; Antibiótico = combate APENAS bactérias (nunca vírus!).",
      "Aedes aegypti: vetor de dengue, zika, chikungunya e febre amarela urbana — prevenção eliminando criadouros de água parada.",
      "Reprodução e ISTs: a fecundação ocorre nas TUBAS UTERINAS; o único método contraceptivo que também protege contra ISTs é o PRESERVATIVO (camisinha masculina ou feminina).",
      "Defeitos da Visão: Miopia (dificuldade de ver longe — imagem antes da retina, lente divergente) × Hipermetropia (dificuldade de ver perto — imagem atrás da retina, lente convergente)."
    ],
    pegadinhas: "Pílula anticoncepcional, DIU, diafragma, vasectomia e laqueadura evitam gravidez, mas NÃO protegem contra ISTs! Apenas a camisinha oferece dupla proteção.",
    visual: {
      type: "table",
      title: "Agentes Causadores de Doenças — Mapa Rápido",
      headers: ["Agente", "Exemplos de Doenças", "Prevenção / Observação"],
      rows: [
        ["Vírus (acelular)", "Dengue, Covid-19, Sarampo, Febre Amarela, HIV", "Vacinas / camisinha / controle de vetores (antibiótico NÃO age)"],
        ["Bactéria (procarionte)", "Tétano, Tuberculose, Sífilis, Difteria, Coqueluche", "Vacinas, higiene, camisinha; tratadas com antibióticos"],
        ["Protozoário", "Doença de Chagas, Malária, Leishmaniose", "Controle de insetos vetores (barbeiro, mosquito-prego)"],
        ["Vermes (Helmintos)", "Esquistossomose, Ascaridíase (lombriga), Teníase", "Saneamento básico, lavar alimentos e cozinhar carnes"]
      ]
    }
  },
  {
    code: "N2f",
    area: "Ciências da Natureza",
    title: "Evolução Biológica",
    editalRef: "Anexo III — Ciências da Natureza, item 2.6",
    resumo: "Item explícito no Edital 2027! Compara Lamarckismo e Darwinismo, explica a Teoria Sintética da Evolução (Neodarwinismo), evidências evolutivas (fósseis) e origem da vida.",
    pontos: [
      "Lamarckismo (refutado): baseava-se na Lei do Uso e Desuso (órgãos muito usados desenvolvem-se) e na Herança dos Caracteres Adquiridos (ex.: girafa 'esticou o pescoço' e passou aos filhos — incorreto!).",
      "Darwinismo (Seleção Natural): já existe VARIABILIDADE natural na população; o ambiente SELECIONA os indivíduos com características mais vantajosas, que sobrevivem e deixam mais descendentes.",
      "Neodarwinismo (Teoria Sintética): une Darwin + Genética moderna — explica que a variabilidade nasce de MUTAÇÕES genéticas aleatórias e recombinação na reprodução sexuada.",
      "Evidências da evolução: registro fóssil, órgãos homólogos (mesma origem embrionária) e semelhanças no DNA."
    ],
    pegadinhas: "O ambiente NÃO 'cria' mutações para ajudar o organismo (isso seria Lamarck)! A mutação é aleatória e pré-existente; o ambiente apenas SELECIONA quem sobrevive melhor (Darwin).",
    visual: {
      type: "table",
      title: "Lamarck × Darwin × Neodarwinismo",
      headers: ["Teoria", "Mecanismo Explicativo", "Exemplo das Girafas"],
      rows: [
        ["Lamarckismo", "Uso e desuso + herança adquirida", "Esticaram o pescoço e transmitiram a mudança (refutada)"],
        ["Darwinismo", "Variabilidade prévia + Seleção Natural", "Girafas já nascidas com pescoço longo sobreviveram mais"],
        ["Neodarwinismo", "Seleção Natural + Mutações + Genética", "Explica a origem genética das variações selecionadas"]
      ]
    }
  },
  {
    code: "N3",
    area: "Ciências da Natureza",
    title: "Terra e Universo (Astronomia)",
    editalRef: "Anexo III — Ciências da Natureza, item 3.1",
    resumo: "Cobra a organização do Sistema Solar (planetas rochosos × gasosos), movimentos da Terra e da Lua (estações do ano, fases lunares, eclipses), ordens de grandeza astronômicas e evolução estelar.",
    pontos: [
      "Ordem dos 8 planetas a partir do Sol: Mercúrio, Vênus, Terra, Marte (4 ROCHOSOS/telúricos, menores e densos) → Júpiter, Saturno, Urano, Netuno (4 GASOSOS/jovianos, gigantes).",
      "Movimentos da Terra: Rotação (em torno de si mesma ≈ 24 h → dias e noites); Translação (em torno do Sol ≈ 365 dias) + inclinação do eixo terrestre (23,5°) → ESTAÇÕES DO ANO!",
      "Fases da Lua (~29,5 dias): Nova, Crescente, Cheia e Minguante — dependem da posição relativa Sol–Terra–Lua.",
      "Eclipses: Solar = Lua entre o Sol e a Terra (Lua Nova); Lunar = Terra entre o Sol e a Lua (Lua Cheia).",
      "Grandezas astronômicas: Ano-luz é unidade de DISTÂNCIA (distância percorrida pela luz em 1 ano), e NÃO de tempo!"
    ],
    pegadinhas: "As estações do ano NÃO são causadas pela distância da Terra ao Sol, e sim pela INCLINAÇÃO do eixo terrestre durante a translação! E ano-luz mede DISTÂNCIA, não tempo.",
    visual: {
      type: "table",
      title: "Classificação dos Planetas do Sistema Solar",
      headers: ["Grupo", "Planetas (em ordem)", "Características Principais"],
      rows: [
        ["Rochosos (Internos)", "Mercúrio, Vênus, Terra, Marte", "Superfície sólida rochosa, menores, mais densos, poucas luas"],
        ["Gasosos (Externos)", "Júpiter, Saturno, Urano, Netuno", "Gigantes de H/He e gelo, menos densos, anéis e muitas luas"]
      ]
    }
  }
];
