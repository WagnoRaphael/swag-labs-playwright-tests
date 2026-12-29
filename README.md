# Swag Labs – Projeto de Automação de Testes

![Playwright Tests](https://github.com/WagnoRaphael/swag-labs-playwright-tests/actions/workflows/playwright.yml/badge.svg)

## Sobre o Projeto

Este projeto contém testes automatizados de ponta a ponta (E2E) para a aplicação [Swag Labs](https://www.saucedemo.com/), uma plataforma demonstrativa de comércio eletrônico utilizada para práticas de testes de software.

O objetivo é validar diferentes cenários de autenticação, lista de produtos, carrinho e checkout por meio de testes automatizados e testes manuais, identificando comportamentos inesperados e documentando possíveis defeitos.

Este projeto faz parte da minha jornada de desenvolvimento profissional em Quality Assurance (QA) e Automação de Testes.

## Tecnologias Utilizadas

- **TypeScript:** Linguagem utilizada no desenvolvimento dos testes automatizados.
- **Playwright:** Framework utilizado para automação de testes e2e.
- **Node.js:** Ambiente de execução JavaScript.
- **Git e GitHub:** Ferramentas utilizadas para controle de versão e gerenciamento do projeto.

## Cenários de Testes Automatizados

### Testes de Login

| ID | Cenário de Teste | Resultado Esperado |
|---|---|---|
| TC-001 | Login com standard_user | Login realizado com sucesso |
| TC-002 | Login com problem_user | Login realizado com sucesso |
| TC-003 | Login com performance_glitch_user | Login realizado com sucesso |
| TC-004 | Login com error_user | Login realizado com sucesso |
| TC-005 | Login com senha incorreta | Exibição de mensagem de erro |
| TC-006 | Login com usuário bloqueado | Exibição de mensagem de bloqueio |
| TC-007 | Login com campos vazios | Exibição de mensagem solicitando o preenchimento do usuário |

### Testes de Carrinho, Checkout e Produtos

| ID | Cenário de Teste | Resultado Esperado |
|---|---|---|
| TC-008 | Trocar de usuário com item no carrinho ([BUG-001](bug-reports/BUG-001.md)) | Carrinho do segundo usuário vazio (falha conhecida) |
| TC-009 | Adicionar produto | Produto aparece no carrinho |
| TC-010 | Remover produto | Carrinho vazio |
| TC-011 | Concluir compra | Mensagem de pedido realizado |
| TC-012 a 014 | Checkout sem nome, sobrenome ou CEP | Mensagem de campo obrigatório |
| TC-015 e 016 | Ordenar por nome (A-Z e Z-A) | Lista ordenada |
| TC-017 e 018 | Ordenar por preço (menor e maior) | Lista ordenada |
| TC-019 | Acessar produtos após logout | Acesso negado |

## Conceitos de Testes Aplicados

- **Teste Positivo:** Validação de acesso utilizando credenciais válidas.
- **Teste Negativo:** Validação de comportamentos com senha incorreta e campos vazios.
- **Teste de Controle de Acesso:** Verificação do comportamento de usuários bloqueados.
- **Teste Orientado a Dados:** Execução de múltiplos cenários utilizando estruturas de repetição (`for...of`).
- **Page Object Model:** Seletores e ações de cada página ficam em classes na pasta `pages/`.
- **Asserções:** Verificação de URLs, elementos da página e mensagens de erro.

## Testes Manuais e Relatórios de Defeitos

Durante os testes exploratórios manuais, foi identificado um comportamento inesperado relacionado ao carrinho de compras.

| ID | Descrição | Status |
|---|---|---|
| BUG-001 | Itens do carrinho aparentemente persistem entre diferentes sessões de usuários. | Confirmado |

Os detalhes do defeito, incluindo passos para reprodução, resultado esperado, resultado obtido e evidências, estão documentados na pasta `bug-reports/`.

## Estrutura do Projeto

```text
swag-labs-playwright-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── bug-reports/
│   ├── Report-Bugs-IMG/
│   ├── Report-Context/
│   └── BUG-001.md
├── data/
│   └── users.ts
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── inventory.spec.ts
│   └── login.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Instalação e Execução

### 1. Clonar o repositório

```bash
git clone https://github.com/WagnoRaphael/swag-labs-playwright-tests.git
cd swag-labs-playwright-tests
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Instalar os navegadores do Playwright

```bash
npx playwright install
```

### 4. Executar os testes automatizados

```bash
npx playwright test
```

### 5. Visualizar o relatório HTML

```bash
npx playwright show-report
```

## Documentação

- **Casos de teste automatizados:** `tests/`
- **Relatórios de defeitos:** `bug-reports/`
- **Configuração do Playwright:** `playwright.config.ts`
- **Automação de integração contínua:** `.github/workflows/`

## Melhorias Futuras

- Executar os testes também no Firefox e no WebKit.
- Desenvolver cenários de testes de API.
- Expandir a integração com GitHub Actions (CI/CD).

## Autor

**Wagno Raphael**

Estudante e entusiasta de Quality Assurance (QA), com foco em qualidade de software, automação de testes e desenvolvimento contínuo de habilidades técnicas.

- **GitHub:** [Wagno Raphael](https://github.com/WagnoRaphael)
- **Repositório:** [Swag Labs – Projeto de Automação de Testes](https://github.com/WagnoRaphael/swag-labs-playwright-tests)