# Newsletter Signup Form

📧 Formulário de inscrição newsletter com integração Mailchimp, construído com React, TypeScript, Vite e Tailwind CSS.

## 🚀 Começar

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Instalação

```bash
# Clonar repositório
git clone <repository-url>
cd newsletter

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O servidor rodará em `http://localhost:5173/`

## 📦 Stack

| Ferramenta | Versão | Propósito |
|-----------|--------|----------|
| **React** | 19.2.0 | Framework UI |
| **TypeScript** | 5.x | Type safety |
| **Vite** | 7.3.1 | Build tool & dev server |
| **Tailwind CSS** | 4.x | Utility-first CSS |
| **Axios** | 1.13.5 | HTTP client |

## 🏗️ Arquitetura

### Estrutura de Pastas

```
src/
├── components/          # Componentes reutilizáveis
│   ├── MailchimpForm.tsx    # Container do formulário
│   ├── EmailInput.tsx       # Campo de entrada
│   ├── SubmitButton.tsx     # Botão de envio
│   └── StatusMessage.tsx    # Mensagens de status
├── hooks/              # Custom React hooks
│   └── useMailchimp.ts  # Lógica de integração
├── pages/              # Componentes de página
│   └── home.tsx        # Página principal
├── App.tsx             # Componente raiz
├── main.tsx            # Entry point
└── index.css           # Estilos globais
```

### Fluxo de Dados

```
Home (página) 
  └─> MailchimpForm (container)
      ├─> EmailInput (input)
      ├─> SubmitButton (botão)
      └─> StatusMessage (feedback)
      
useMailchimp hook (gerencia estado e requisições)
```

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um `.env` na raiz do projeto:

```env
VITE_MAILCHIMP_ACTION_URL=https://<dc>.list-manage.com/subscribe/post?u=<user_id>&id=<list_id>
```

Consulte `.env.example` para referência.

## 🔧 Como Usar

### 1. Obter URL do Mailchimp

1. Acesse sua conta [Mailchimp](https://mailchimp.com)
2. Vá para **Audience** → **Signup forms** → **Embedded forms**
3. Copie o atributo `action` do formulário HTML:
   ```html
   <form action="https://<dc>.list-manage.com/subscribe/post?u=...&id=..." method="post">
   ```

### 2. Configurar Variável de Ambiente

Cole a URL no arquivo `.env`:

```env
VITE_MAILCHIMP_ACTION_URL=https://your-domain.list-manage.com/subscribe/post?u=xxx&id=yyy
```

### 3. Testar Formulário

Execute `npm run dev` e abra o navegador. O formulário está pronto para receber inscrições.

## 🎯 Componentes

### `MailchimpForm`
Container principal que orquestra todos os elementos do formulário.

**Props:**
- `actionUrl` (string) - URL de ação do Mailchimp

### `EmailInput`
Campo de entrada com validação HTML5.

**Props:**
- `value` (string) - Valor atual do email
- `onChange` (function) - Callback ao mudar valor

### `SubmitButton`
Botão com estados (normal, enviando, desabilitado).

**Props:**
- `disabled` (boolean) - Desabilitar botão
- `children` (ReactNode) - Conteúdo do botão

### `StatusMessage`
Mostra mensagens de sucesso/erro fora do formulário.

**Props:**
- `status` ('idle' | 'sending' | 'success' | 'error') - Estado atual

## 🎨 Customização

### Cores
Edite as classes Tailwind nos componentes ou configure `tailwind.config.js`:

```js
theme: {
  colors: {
    // Suas cores personalizadas
  }
}
```

### Espaçamento
Ajuste padding/margin usando classes Tailwind:
- `p-3` = 12px de padding
- `m-3` = 12px de margin
- `gap-8` = 32px de espaço entre elementos

## 📝 Desenvolvimento

### Scripts Disponíveis

```bash
npm run dev      # Iniciar servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
npm run lint     # Verificar linting
```



## 📞 Suporte

Para dúvidas sobre integração Mailchimp, consulte a [documentação oficial](https://mailchimp.com/developer/marketing/docs/).

---

**Desenvolvido Por Eric Machado com React + Tailwind CSS**