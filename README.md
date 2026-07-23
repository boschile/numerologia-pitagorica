# Numerologia Pitagórica - Independência Financeira

MVP para capturar leads interessados em consultoria de aposentadoria usando numerologia pitagórica como gatilho emocional.

## O Que É

Quiz de 8 perguntas que:
1. Calcula o número pitagórico do usuário
2. Identifica seu "tipo de bloqueio mental com dinheiro"
3. Oferece esperança + 3 afirmações personalizadas
4. Captura email/WhatsApp com CTA segmentado
5. Envia email automático com PDF das afirmações
6. Redireciona para WhatsApp pré-preenchido

## Como Usar

### Opção 1: GitHub Pages (Recomendado)

```bash
git clone https://github.com/seu-usuario/numerologia-pitagorica.git
cd numerologia-pitagorica
git push origin main
```

Acesse: `https://seu-usuario.github.io/numerologia-pitagorica`

### Opção 2: Local (Desenvolvimento)

```bash
# Instale uma extensão Live Server no VS Code
# Ou abra um servidor Python simples
python -m http.server 8000
# Acesse: http://localhost:8000
```

## Setup Integrações

### Formspree (Captura de Dados)

1. Acesse https://formspree.io
2. Crie um formulário novo
3. Copie o endpoint (`https://formspree.io/f/seu-id`)
4. Cole em `script.js` na linha do Formspree

```javascript
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/seu-id';
```

### Zapier (Email Automático)

1. Acesse https://zapier.com
2. Crie um "Zap" com trigger: Webhook → Email
3. Configure email com template:
   - Assunto: "Suas Afirmações Personalizadas - Numerologia"
   - Body: Link para baixar PDF + CTA WhatsApp

### WhatsApp (Direto)

Sem configuração necessária. Link é pré-preenchido automaticamente.

## Arquitetura

```
├── index.html          # Quiz + Resultado + Formulário
├── style.css           # Design mobile-first
├── script.js           # Lógica + Numerologia + Integrações
├── .gitignore          # Arquivos a ignorar
└── README.md           # Este arquivo
```

## Customização

### Mudar as 8 Perguntas

Edite `script.js`, procure por `const questions`:

```javascript
const questions = [
  { id: 'nome', text: 'Seu nome completo', type: 'text' },
  // ... adicione mais
];
```

### Mudar Tipos de Bloqueio

Edite `script.js`, procure por `const blockageTypes`:

```javascript
const blockageTypes = {
  1: { name: 'Independência', description: '...' },
  2: { name: 'Confiança', description: '...' },
  // ... customize
};
```

### Mudar Cores/Design

Edite `style.css` — tudo está comentado:

```css
:root {
  --primary: #2d5016;    /* Verde prosperidade */
  --secondary: #f59e0b;  /* Dourado confiança */
  /* ... customize */
}
```

## Deploy

### GitHub Pages (Automático)

1. Vá em Settings → Pages
2. Selecione "Source: main branch"
3. Salve
4. Site fica live em 2 minutos

### Netlify (Alternativa Grátis)

```bash
npm install -g netlify-cli
netlify deploy
```

## Métricas para Acompanhar

- Taxa de conclusão do quiz (≥ 80%)
- Taxa de preenchimento do formulário final (≥ 70%)
- Taxa de clique em WhatsApp (≥ 50%)
- Conversão em consulta/ebook (meta: 20%)

## Troubleshooting

### Quiz não calcula resultado
- Abra DevTools (F12)
- Veja o console por erros
- Verifique `calculateNumerology()` em script.js

### Email não chega
- Confirme endpoint Formspree em script.js
- Teste webhook em Zapier
- Veja spam/lixo eletrônico

### Mobile quebrado
- Redimensione browser (DevTools)
- Teste em celular real
- Ajuste `style.css` para viewport

## Roadmap Pós-MVP

- [ ] Integrar pagamento (ebook R$ 47)
- [ ] Dashboard com conversões
- [ ] Email sequence de 5 dias
- [ ] Chatbot com IA para qualify leads
- [ ] App mobile (React Native)

## Contato

Dúvidas? Abra uma issue ou envie email.

---

**Status:** MVP em validação (5 contatos)
**Última atualização:** 2026-07-23
