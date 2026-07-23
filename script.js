/**
 * Numerologia Pitagórica - Script Principal
 * MVP para capturar leads usando numerologia como gatilho emocional
 */

// ==========================================
// CONFIGURAÇÃO GLOBAL
// ==========================================

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mrenanbg'; // ALTERE AQUI
const WHATSAPP_NUMBER = '5511941009632'; // ALTERE AQUI (ex: 5511987654321)
const MAX_QUESTIONS = 8;
let currentQuestion = 0;
let quizData = {
  nome: '',
  dataNascimento: '',
  profissao: '',
  renda: '',
  tempoAposentadoria: '',
  impedimento: [],
  emocao: '',
  crenca: ''
};

// ==========================================
// PERGUNTAS DO QUIZ
// ==========================================

const questions = [
  {
    id: 'nome',
    text: 'Qual seu nome completo?',
    type: 'text',
    placeholder: 'Seu nome aqui',
    required: true
  },
  {
    id: 'dataNascimento',
    text: 'Qual sua data de nascimento?',
    type: 'date',
    required: true
  },
  {
    id: 'profissao',
    text: 'Qual é sua profissão?',
    type: 'select',
    options: [
      { value: 'eletricista', label: 'Eletricista' },
      { value: 'pedreiro', label: 'Pedreiro' },
      { value: 'encanador', label: 'Encanador' },
      { value: 'engenheiro', label: 'Engenheiro' },
      { value: 'medico', label: 'Médico' },
      { value: 'dentista', label: 'Dentista' },
      { value: 'corretor', label: 'Corretor de Imóveis' },
      { value: 'vendedor', label: 'Vendedor' },
      { value: 'motorista-app', label: 'Motorista de App' },
      { value: 'autônomo', label: 'Autônomo/Outra Profissão' }
    ],
    required: true
  },
  {
    id: 'renda',
    text: 'Qual sua renda mensal aproximada?',
    type: 'select',
    options: [
      { value: 'ate-3k', label: 'Até R$ 3 mil' },
      { value: '3k-7k', label: 'R$ 3 mil a R$ 7 mil' },
      { value: 'acima-7k', label: 'Acima de R$ 7 mil' }
    ],
    required: true
  },
  {
    id: 'tempoAposentadoria',
    text: 'Há quanto tempo pensa em se aposentar?',
    type: 'select',
    options: [
      { value: 'menos-1ano', label: 'Menos de 1 ano' },
      { value: '1-3anos', label: '1 a 3 anos' },
      { value: '3-5anos', label: '3 a 5 anos' },
      { value: '5-10anos', label: '5 a 10 anos' },
      { value: 'acima-10anos', label: 'Mais de 10 anos' }
    ],
    required: true
  },
  {
    id: 'impedimento',
    text: 'O que MAIS te impede de poupar? (pode marcar mais de uma)',
    type: 'checkbox',
    options: [
      { value: 'medo-perder', label: 'Medo de perder dinheiro' },
      { value: 'impulso-gastar', label: 'Impulso de gastar' },
      { value: 'falta-disciplina', label: 'Falta de disciplina' },
      { value: 'nunca-ter', label: 'Crença de que "nunca vou ter"' },
      { value: 'desconfianca', label: 'Desconfiança em investimentos' }
    ],
    required: true
  },
  {
    id: 'emocao',
    text: 'Qual sua principal emoção ao falar sobre dinheiro?',
    type: 'radio',
    options: [
      { value: 'medo', label: '😰 Medo' },
      { value: 'ansiedade', label: '😰 Ansiedade' },
      { value: 'culpa', label: '😔 Culpa' },
      { value: 'frustacao', label: '😤 Frustração' },
      { value: 'esperanca', label: '✨ Esperança' }
    ],
    required: true
  },
  {
    id: 'crenca',
    text: 'Você acredita que é possível se aposentar?',
    type: 'radio',
    options: [
      { value: 'sim', label: '✅ Sim, tenho certeza' },
      { value: 'talvez', label: '🤔 Talvez, mas tenho dúvidas' },
      { value: 'nao', label: '❌ Não, parece impossível' }
    ],
    required: true
  }
];

// ==========================================
// TIPOS DE BLOQUEIO (por número pitagórico)
// ==========================================

const blockageTypes = {
  1: {
    name: 'Independência Bloqueada',
    color: '#e74c3c',
    description: 'Você é um tipo 1: O Líder Independente. Tem dificuldade em pedir ajuda ou seguir planos. Prefere fazer tudo sozinho, mas isso cansa.',
    affirmations: [
      '"Permitir que outros me ajudem é força, não fraqueza."',
      '"Sou capaz de ganhar dinheiro e também de preservá-lo com sabedoria."',
      '"Minha independência crescerá quando eu aprender a delegar."'
    ],
    hope: 'Líderes como você ganham bem porque têm talento natural. O próximo passo é organizar esse talento para que trabalhe por você, não o contrário.'
  },
  2: {
    name: 'Confiança Abalada',
    color: '#f39c12',
    description: 'Você é um tipo 2: O Sensível. Duvida de suas capacidades e teme o julgamento alheio. Por isso protege seu dinheiro com medo.',
    affirmations: [
      '"Confio na minha capacidade de tomar boas decisões financeiras."',
      '"Meu dinheiro está seguro comigo e nas pessoas certas."',
      '"Mereço estabilidade e segurança financeira."'
    ],
    hope: 'Pessoas sensíveis como você têm uma vantagem: sentem quando algo está errado. Use isso a favor: confie em seu instinto para poupar.'
  },
  3: {
    name: 'Criatividade Retida',
    color: '#3498db',
    description: 'Você é um tipo 3: O Criativo. Tem ideias geniais, mas não as estrutura. Gasta impulsivamente, depois se arrepende.',
    affirmations: [
      '"Minha criatividade merece ser estruturada e recompensada."',
      '"Posso ser criativo E disciplinado com meu dinheiro."',
      '"Cada real que poupo é uma obra de arte que construo."'
    ],
    hope: 'Criadores como você têm potencial infinito de renda. Agora canalizar essa criatividade para criar uma estratégia financeira sólida.'
  },
  4: {
    name: 'Alicerce Fraco',
    color: '#9b59b6',
    description: 'Você é um tipo 4: O Construtor. Sente falta de base sólida. Sem um plano claro, não consegue começar.',
    affirmations: [
      '"Posso construir meu alicerce financeiro passo a passo."',
      '"Cada pequeno passo de poupança é um bloco do meu futuro."',
      '"Minha estabilidade financeira começa hoje."'
    ],
    hope: 'Construtores como você precisam de um projeto. Vamos montar juntos o plano que falta. Uma vez que tiver a estrutura, você avança rápido.'
  },
  5: {
    name: 'Liberdade Desenfreada',
    color: '#1abc9c',
    description: 'Você é um tipo 5: O Explorador. Sente dinheiro como uma prisão, por isso gasta. Quer liberdade acima de tudo.',
    affirmations: [
      '"Verdadeira liberdade é ter escolhas, não ter falta de dinheiro."',
      '"Poupar me dá ainda MAIS liberdade para viajar e viver."',
      '"Cada real investido hoje me compra liberdade amanhã."'
    ],
    hope: 'Exploradores como você não nascem para economizar no sentido tradicional. Mas entendem que a verdadeira liberdade = ter dinheiro. Aí tudo muda.'
  },
  6: {
    name: 'Culpa Bloqueante',
    color: '#e67e22',
    description: 'Você é um tipo 6: O Protetor. Sente culpa por ganhar bem enquanto outros sofrem. Gasta para "equilibrar" essa culpa.',
    affirmations: [
      '"Posso ser bem-sucedido E generoso com quem amo."',
      '"Minha riqueza é minha responsabilidade e oportunidade."',
      '"Ajudar os outros começa cuidando bem de mim mesmo."'
    ],
    hope: 'Protetores como você têm coração grande. Entenda: cuidar bem de suas finanças é também cuidar de quem você ama. Aí tudo faz sentido.'
  },
  7: {
    name: 'Busca Perfeccionista',
    color: '#2ecc71',
    description: 'Você é um tipo 7: O Buscador. Quer a solução perfeita antes de agir. Enquanto busca, o tempo passa e não poupa nada.',
    affirmations: [
      '"Não preciso da solução perfeita para começar a poupar."',
      '"Ação imperfeita é melhor que inação perfeita."',
      '"Meu plano financeiro evolui conforme eu aprendo."'
    ],
    hope: 'Buscadores como você têm fome de conhecimento. Bom: agora que sabe o problema, pare de buscar e comece a FAZER. A prática é o verdadeiro conhecimento.'
  },
  8: {
    name: 'Poder Perdido',
    color: '#c0392b',
    description: 'Você é um tipo 8: O Realizador. Tem força de vontade, mas sente que perdeu controle sobre seu dinheiro.',
    affirmations: [
      '"Recupero o controle sobre minhas finanças AGORA."',
      '"Meu poder de ganho + planejamento = segurança garantida."',
      '"Comando meu dinheiro, ele não me comanda."'
    ],
    hope: 'Realizadores como você nascem para vencer. Você perdeu o controle? Não importa. Agora vamos recuperá-lo. Sua força é exatamente o que precisa.'
  },
  9: {
    name: 'Ciclos de Repetição',
    color: '#34495e',
    description: 'Você é um tipo 9: O Transformador. Vive ciclos: ganha, gasta tudo, recomeça. Mas não consegue sair deste loop.',
    affirmations: [
      '"Esse ciclo terminará comigo. Sou o último a repetir essa história."',
      '"Posso transformar meu padrão de hoje em riqueza amanhã."',
      '"Meu novo ciclo começa agora: ganha, poupa, investe, prospera."'
    ],
    hope: 'Transformadores como você têm uma vantagem única: conhecem o ciclo. Agora use esse conhecimento para quebrá-lo. Você é exatamente quem pode fazer isso.'
  }
};

// ==========================================
// FUNÇÃO: Calcular Numerologia Pitagórica
// ==========================================

function calculateNumerology(birthDate) {
  // Remove hífens e transforma em string de números
  const dateStr = birthDate.replace(/-/g, '').replace(/\D/g, '');

  // Soma todos os dígitos
  let sum = dateStr.split('').reduce((acc, digit) => acc + parseInt(digit), 0);

  // Continua somando até chegar a um dígito (1-9)
  while (sum > 9) {
    sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
  }

  return sum === 0 ? 9 : sum; // 0 vira 9
}

// ==========================================
// FUNÇÃO: Renderizar Questão
// ==========================================

function renderQuestion() {
  const question = questions[currentQuestion];
  const questionText = document.getElementById('question-text');
  const questionInput = document.getElementById('question-input');
  const currentCounter = document.getElementById('current-question');
  const progressFill = document.getElementById('progress-fill');

  questionText.textContent = question.text;
  currentCounter.textContent = currentQuestion + 1;
  progressFill.style.width = ((currentQuestion + 1) / MAX_QUESTIONS) * 100 + '%';

  // Limpar input anterior
  questionInput.innerHTML = '';

  // Renderizar tipo de input
  if (question.type === 'text') {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = question.placeholder || '';
    input.value = quizData[question.id] || '';
    input.addEventListener('change', (e) => {
      quizData[question.id] = e.target.value;
    });
    questionInput.appendChild(input);
    input.focus();
  }

  if (question.type === 'date') {
    const input = document.createElement('input');
    input.type = 'date';
    input.value = quizData[question.id] || '';
    input.addEventListener('change', (e) => {
      quizData[question.id] = e.target.value;
    });
    questionInput.appendChild(input);
  }

  if (question.type === 'select') {
    const select = document.createElement('select');
    select.innerHTML = '<option value="">Selecione...</option>';
    question.options.forEach(opt => {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.label;
      if (quizData[question.id] === opt.value) {
        option.selected = true;
      }
      select.appendChild(option);
    });
    select.addEventListener('change', (e) => {
      quizData[question.id] = e.target.value;
    });
    questionInput.appendChild(select);
  }

  if (question.type === 'radio') {
    const div = document.createElement('div');
    div.className = 'radio-group';
    question.options.forEach(opt => {
      const label = document.createElement('label');
      label.className = 'radio-item';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = question.id;
      input.value = opt.value;
      if (quizData[question.id] === opt.value) {
        input.checked = true;
      }
      input.addEventListener('change', (e) => {
        quizData[question.id] = e.target.value;
      });
      const labelText = document.createElement('label');
      labelText.textContent = opt.label;
      label.appendChild(input);
      label.appendChild(labelText);
      div.appendChild(label);
    });
    questionInput.appendChild(div);
  }

  if (question.type === 'checkbox') {
    const div = document.createElement('div');
    div.className = 'checkbox-group';
    question.options.forEach(opt => {
      const label = document.createElement('label');
      label.className = 'checkbox-item';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = question.id;
      input.value = opt.value;
      if (Array.isArray(quizData[question.id]) && quizData[question.id].includes(opt.value)) {
        input.checked = true;
      }
      input.addEventListener('change', (e) => {
        if (!Array.isArray(quizData[question.id])) {
          quizData[question.id] = [];
        }
        if (e.target.checked) {
          quizData[question.id].push(e.target.value);
        } else {
          quizData[question.id] = quizData[question.id].filter(v => v !== e.target.value);
        }
      });
      const labelText = document.createElement('label');
      labelText.textContent = opt.label;
      label.appendChild(input);
      label.appendChild(labelText);
      div.appendChild(label);
    });
    questionInput.appendChild(div);
  }

  // Mostrar/Esconder botões
  document.getElementById('prev-btn').style.display = currentQuestion > 0 ? 'block' : 'none';
  document.getElementById('next-btn').textContent = currentQuestion === MAX_QUESTIONS - 1 ? 'Ver Resultado →' : 'Próxima →';
}

// ==========================================
// FUNÇÃO: Validar Questão
// ==========================================

function isQuestionAnswered() {
  const question = questions[currentQuestion];
  const answer = quizData[question.id];

  if (!question.required) return true;
  if (question.type === 'checkbox') {
    return Array.isArray(answer) && answer.length > 0;
  }
  return answer && answer !== '';
}

// ==========================================
// FUNÇÃO: Mostrar Resultado
// ==========================================

function showResult() {
  const numerologyNumber = calculateNumerology(quizData.dataNascimento);
  const blockage = blockageTypes[numerologyNumber];

  // Armazenar para depois (formulário final)
  quizData.numeroNumerologia = numerologyNumber;
  quizData.tipoBlockeio = blockage.name;

  // Renderizar resultado
  document.getElementById('result-title').textContent = blockage.name;
  document.getElementById('result-description').textContent = blockage.description;
  document.getElementById('hope-text').textContent = blockage.hope;

  // Afirmações
  const affirmationsList = document.getElementById('affirmations-list');
  affirmationsList.innerHTML = '';
  blockage.affirmations.forEach(aff => {
    const div = document.createElement('div');
    div.className = 'affirmation-item';
    div.textContent = aff;
    affirmationsList.appendChild(div);
  });

  // Botão de download
  document.getElementById('download-pdf-btn').addEventListener('click', () => {
    downloadAffirmationsPDF(blockage, numerologyNumber);
  });

  showSection('result-section');
}

// ==========================================
// FUNÇÃO: Download PDF
// ==========================================

function downloadAffirmationsPDF(blockage, number) {
  const element = document.getElementById('affirmations-list');
  const opt = {
    margin: 10,
    filename: `afirmacoes-numerologia-${number}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
  };

  html2pdf().set(opt).from(element).save();
}

// ==========================================
// FUNÇÃO: Mostrar Seção
// ==========================================

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// FUNÇÃO: Continuar para Formulário
// ==========================================

document.getElementById('continue-btn')?.addEventListener('click', () => {
  document.getElementById('quiz-data').value = JSON.stringify(quizData);
  showSection('form-section');
});

// ==========================================
// FUNÇÃO: Enviar Formulário
// ==========================================

document.getElementById('capture-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const whatsapp = document.getElementById('whatsapp').value;
  const email = document.getElementById('email').value;
  const income = document.getElementById('income').value;

  // Preparar dados
  const formData = new FormData();
  formData.append('name', name);
  formData.append('whatsapp', whatsapp);
  formData.append('email', email);
  formData.append('income', income);
  formData.append('numerologia', quizData.numeroNumerologia);
  formData.append('bloqueio', quizData.tipoBlockeio);
  formData.append('_subject', `Novo Lead - Numerologia: ${quizData.tipoBlockeio}`);

  try {
    // Enviar para Formspree
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      // Sucesso - Redirecionar para WhatsApp
      const whatsappMessage = encodeURIComponent(
        `Olá! Vim do teste de numerologia pitagórica e descobri que sou o tipo "${quizData.tipoBlockeio}". Gostaria de saber mais sobre como destravar meus bloqueios com dinheiro.`
      );
      const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

      // Mostrar sucesso e redirecionar
      showSection('success-section');
      document.querySelector('a[target="_blank"]').href = whatsappLink;
    } else {
      alert('Erro ao enviar. Tente novamente.');
    }
  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao conectar. Verifique sua conexão.');
  }
});

// ==========================================
// NAVEGAÇÃO DO QUIZ
// ==========================================

document.getElementById('next-btn')?.addEventListener('click', () => {
  if (!isQuestionAnswered()) {
    alert('Por favor, responda esta pergunta.');
    return;
  }

  if (currentQuestion < MAX_QUESTIONS - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
});

document.getElementById('prev-btn')?.addEventListener('click', () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

// ==========================================
// INICIALIZAR
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  showSection('quiz-section');
});
