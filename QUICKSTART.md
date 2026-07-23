# 🚀 QUICKSTART - Numerologia Pitagórica MVP

Tudo pronto. Aqui está o caminho mais rápido para sair do zero até os primeiros 5 contatos validando.

## Passo 1: Preparar Credenciais (15 min)

### A. Criar Formspree (Captura de Dados)

1. Acesse: https://formspree.io
2. Clique em "Sign Up"
3. Crie uma conta com seu email
4. Clique em "New Form"
5. Preencha com `numerologia-pitagorica`
6. Copie o ID do formulário (ex: `f/xyzabc123`)

**Em script.js, linha 21:**
```javascript
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyzabc123'; // PASTE AQUI
```

### B. Configurar WhatsApp (seu número)

**Em script.js, linha 22:**
```javascript
const WHATSAPP_NUMBER = '5511987654321'; // Seu número sem máscara (55 + DDD + número)
```

### C. Setup Zapier (Email Automático - Opcional para MVP)

**Por enquanto PULE ISTO.** Quando o Formspree receber dados, você vai receber por email. Depois automiza com Zapier.

---

## Passo 2: Testar Localmente (10 min)

### Opção A: Python (Mais fácil)

```bash
cd numerologia-pitagorica
python -m http.server 8000
```

Acesse: `http://localhost:8000`

### Opção B: VS Code Live Server

1. Instale extensão "Live Server" (5s)
2. Clique direito em `index.html` → "Open with Live Server"
3. Browser abre automaticamente

### Opção C: Abrir direto no browser

```bash
# Mac
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

**Teste:**
- Responda o quiz completo
- Veja o resultado aparecer
- Baixe o PDF das afirmações
- Preencha o formulário final (use seu número real no WhatsApp)

---

## Passo 3: Deploy no GitHub Pages (5 min)

### A. Criar repositório no GitHub

1. Acesse: https://github.com/new
2. Nome: `numerologia-pitagorica`
3. Descrição: "MVP de funil com numerologia pitagórica"
4. Clique: "Create Repository"

### B. Push do código

```bash
cd numerologia-pitagorica

# Inicializar git
git init
git add .
git commit -m "Initial commit: MVP numerologia"

# Adicionar remote (copie do GitHub)
git remote add origin https://github.com/seu-usuario/numerologia-pitagorica.git
git branch -M main
git push -u origin main
```

### C. Ativar GitHub Pages

1. Vá em **Settings** → **Pages**
2. Source: `Deploy from a branch`
3. Branch: `main` / folder: `/ (root)`
4. Clique: Save

**Sua URL fica:** `https://seu-usuario.github.io/numerologia-pitagorica`

Aguarde 2 minutos. Site tá live!

---

## Passo 4: Testar com 5 Contatos (Fase de Validação)

### Lista de 5 contatos para validar:

Crie uma lista com:
- [ ] 1 amigo/conhecida da sua rede
- [ ] 1 contato profissional (LinkedIn)
- [ ] 1 pessoa do seu terapeuta amigo (pediu indicação?)
- [ ] 1 pessoa de grupo/comunidade
- [ ] 1 você mesmo (double-check)

### Enviar link:

**Link curto (mais pro):**
Use: https://tinyurl.com ou bit.ly para encurtar a URL do GitHub Pages

**Mensagem modelo:**
```
Opa! Criei um teste de numerologia que descobri que meu amigo terapeuta usa. 
Leva 2 min. Queria saber seu feedback.

[LINK]

Depois me diz qual número saiu pra você? 👀
```

### Coletar Feedback:

Depois que responderem:
- "Qual número saiu?"
- "Se identificou com o resultado?"
- "Teria interesse em saber mais sobre aposentadoria?"
- "Faria sentido uma consultoria sobre isso?"

**Registre em uma planilha:**
- Nome / Número / Identificação (%) / Interesse (S/N) / Converteria em consulta? (S/N)

---

## Passo 5: Analisar Resultados (30 min)

Após os 5 responderem, execute:

**Métrica 1: Taxa de Conclusão**
- 5/5 completaram? = 100% ✅
- Se não, qual questão foi difícil?

**Métrica 2: Identificação**
- Quantos se identificaram? (meta: 4/5 = 80%)
- Qual tipo foi mais identificado?

**Métrica 3: Interesse**
- Quantos têm interesse em consulta? (meta: 2-3/5 = 40-60%)
- Qual segmento de renda (sem poupança / até 500 / acima 500)?

**Métrica 4: Feedback Qualitativo**
- O que acharam melhor?
- O que faltou?
- Sugestões de melhoria?

---

## Passo 6: Ajustes Rápidos (Baseado em Feedback)

**Se a taxa de conclusão foi < 80%:**
- Questão muito complicada?
- Campo de data bugado no celular?
- Texto confuso?

**Fixe em `script.js` ou `index.html` e faça push de novo:**

```bash
git add .
git commit -m "Fix: melhorar UX da questão X"
git push
```

Site atualiza automaticamente em 2 min.

**Se a identificação foi < 80%:**
- Descrição dos tipos de bloqueio está genérica?
- Afirmações não ressoam?
- Customize os `blockageTypes` em `script.js`

**Se o interesse foi < 30%:**
- CTA não está claro?
- Esperança (hope message) não inspira?
- Adicione case de sucesso real nela

---

## Próximos Passos Após Validação

✅ Validou com 5 contatos com sucesso?

Agora escolha:

### Opção A: Escalar com Tráfego Pago
- Usar Facebook/Instagram Ads
- Apontar para o quiz
- Meta: 100-500 leads/mês

### Opção B: Integrar Pagamento
- Adicionar Stripe/PIX
- Vender ebook direto no site
- Automatizar fluxo de email

### Opção C: Implementar Email Sequence
- 5 emails em 7 dias
- Levar de "resultado" para "consultoria"
- Aumentar conversão de 30% para 50%

---

## Support Rápido

**Quiz não salva as respostas?**
- DevTools (F12) → Console
- Procure por erros
- Cheque `script.js` no Formspree endpoint

**Formulário não envia?**
- Confirmou Formspree? (deve estar recebendo emails em sua caixa)
- Whatsapp_number está sem máscara? (5511987654321, não (11) 98765-4321)

**PDF não baixa?**
- html2pdf.js carregou? (Vê no DevTools → Network)
- Tente em outro browser

---

**Bora lá! Você tem tudo. A próxima etapa é ação.** 🚀

Tempo total setup → primeiros 5 validados: **2-3 horas**

Boa sorte!
