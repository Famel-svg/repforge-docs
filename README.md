# RepForge

Caderno de treino nativo para Android: fichas, plano semanal, registro de séries em um toque e evolução. Offline, sem conta, sem anúncios.

![Kotlin](https://img.shields.io/badge/Kotlin-Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white)
![Android](https://img.shields.io/badge/Android-minSdk%2026%20%7C%20targetSdk%2036-3DDC84?logo=android&logoColor=white)

**[Experimente na página do app](https://famel-svg.github.io/repforge-docs/)** (interativa, no navegador)

**Português** | [English](#english)

> Este repositório é a vitrine pública do app: telas, recursos e documentação. O código-fonte é privado.

## Telas

<table>
  <tr>
    <td align="center"><img src="screenshots/pt-BR/01-inicio.png" width="220"><br>Início: semana, treino de hoje, peso corporal e sequência</td>
    <td align="center"><img src="screenshots/pt-BR/02-treino.png" width="220"><br>Treino: série em um toque, recorde, última vez e descanso</td>
    <td align="center"><img src="screenshots/pt-BR/03-resumo.png" width="220"><br>Resumo: duração, volume, recordes e músculos</td>
    <td align="center"><img src="screenshots/pt-BR/04-plano.png" width="220"><br>Plano: ficha de cada dia ou rotação A, B, C</td>
  </tr>
  <tr>
    <td align="center"><img src="screenshots/pt-BR/05-evolucao.png" width="220"><br>Evolução: dias treinados, atividade de 52 semanas e peso</td>
    <td align="center"><img src="screenshots/pt-BR/06-mapa-muscular.png" width="220"><br>Equilíbrio muscular: séries por músculo e meta (3 semanas anteriores: Pro)</td>
    <td align="center"><img src="screenshots/pt-BR/07-recuperacao.png" width="220"><br>Recuperação: quando cada músculo foi treinado</td>
    <td align="center"><img src="screenshots/pt-BR/08-biblioteca.png" width="220"><br>Biblioteca: 264 exercícios com busca e filtros</td>
  </tr>
  <tr>
    <td align="center"><img src="screenshots/pt-BR/09-historico.png" width="220"><br>Histórico: treinos por mês com séries e volume</td>
    <td align="center"><img src="screenshots/pt-BR/10-cartao.png" width="220"><br>Compartilhar resumo: imagem do dia, mês ou ano</td>
    <td align="center"><img src="screenshots/pt-BR/11-ficha-por-link.png" width="220"><br>Compartilhar ficha: QR code, link ou texto</td>
    <td align="center"><img src="screenshots/pt-BR/12-ajustes.png" width="220"><br>Ajustes: descanso, passo do peso, lembrete, meta e cores</td>
  </tr>
</table>

## Funcionalidades

**Treino guiado**
- Registro de série em um toque, com valores pré-preenchidos e botões +/-.
- Timer de descanso (com notificação), cronômetro da sessão e tela sempre ligada durante o treino.
- Tipos de exercício: repetições, por tempo, peso corporal (carga extra opcional), por lado e cardio.
- Tipos de série (aquecimento, drop, falha), RPE opcional, nota por exercício, supersets e desfazer.
- Volume da sessão ao vivo no cabeçalho do treino.
- Recordes, última performance e resumo ao finalizar, com marcos (dias de treino, meta da semana e dias no mês).
- Aviso quando um exercício passa 5 treinos ou mais sem recorde.

**Plano semanal ou em rotação**
- Ficha por dia da semana, reagendamento pontual e cartão "Treino de hoje".
- Modo rotação (A, B, C), com ordem ajustável.
- Fichas criáveis e duplicáveis; modelos Full body, ABC e Upper/Lower. Até 5 no plano grátis, ilimitadas no Pro.
- Regras de progressão por ficha: nenhuma, linear, dupla, por tempo e deload.

**Evolução**
- Sequência semanal, mapa de atividade de 52 semanas, volume dos últimos 7 dias.
- Séries por músculo com mapa corporal (frente/costas) e modo recuperação, 1RM por exercício e histórico de treinos.
- Peso corporal com gráfico (dados só no aparelho).
- Faixa semanal de séries por músculo. A comparação com as três semanas anteriores é do Pro.

**Compartilhar**
- Resumo do dia, do mês ou do ano como imagem, em formato Stories, Feed ou Figurinha. Cartões Claro e Forja e imagem sem a marca são do Pro.
- Ficha por QR code ou link: ela vai dentro do próprio link, sem servidor. Também sai como texto.

**Biblioteca**
- Catálogo offline de 264 exercícios em pt-BR (nomes em inglês quando o idioma do app é inglês), com busca por nome, músculo e equipamento, mais exercícios personalizados.

**Backup e importação**
- Exportar/importar JSON (com deduplicação; inclui plano, sessões e regras).
- Backup automático em uma pasta escolhida por você.
- Importação de CSV do Strong, do Hevy e do FitNotes.

**Widget e notificações**
- Widget de tela inicial (Glance) e botões Treino e Descanso nas configurações rápidas do Android.
- Notificação do descanso que já registra a próxima série.
- Lembrete nos dias com treino planejado, no horário escolhido (vem desligado), e aviso na tela inicial após 7 dias sem treinar.

**RepForge Pro**
- Compra única vitalícia via Google Play Billing. O plano grátis tem até 5 fichas.
- Pro: fichas ilimitadas, 1RM em 90 dias e todo o histórico, séries por músculo comparadas com as 3 semanas anteriores, mapa corporal mensal/total, sugestões de progressão, dica de carga pelo RPE, calculadora de anilhas, cartões Claro e Forja e imagem sem a marca.

Também: tema sistema/claro/escuro, 8 cores de destaque, três animações de abertura sorteadas, inglês e pt-BR com idioma por app, onboarding.

## Arquitetura

```
app/src/main/java/com/repforge/app/
  data/          Room (WorkoutDatabase), repositório, DataStore, backup, import CSV, Billing (ProStore)
  domain/        regras puras: modelos, progressão, métricas, plano, anilhas, validação, modelos de ficha
  presentation/  telas Compose por feature, tema, navegação
  widget/        widget Glance
  notify/        notificação do timer de descanso
```

- **Camadas** data / domain / presentation, com a lógica de negócio em `domain` coberta por testes unitários.
- **Room v5** com migrações 1→5 e schemas exportados em `app/schemas`; o `MigrationTest` instrumentado valida as migrações.
- **Offline-first e sem conta:** dados locais; o catálogo vem de `assets/exercises.json`. A única chamada de rede do app é o Google Play Billing.
- **Navegação:** Navigation Compose com 4 abas (Início/Treino, Plano, Evolução, Biblioteca).

## Stack

| Área | Tecnologia |
|---|---|
| Linguagem | Kotlin |
| UI | Jetpack Compose, Material 3 (BOM 2025.09.00) |
| Navegação | Navigation Compose 2.9 |
| Persistência | Room 2.8 (KSP), DataStore Preferences |
| Widget | Glance AppWidget |
| Compras | Google Play Billing 9 |
| Build | Gradle (Kotlin DSL), R8 em release |
| Testes | JUnit (unitários), AndroidX Test + room-testing (instrumentados) |
| CI | GitHub Actions |

## Status

Pré-lançamento (versão 2.0.0). Publicação no Google Play em preparação (teste fechado).

## Autor

Rafael - [LinkedIn](https://www.linkedin.com/in/rafaeltanimoto/)

---

## English

RepForge is a native Android strength-training logbook: workout sheets, a weekly plan, one-tap set logging and progress tracking. Offline, no account, no ads. Built with Kotlin and Jetpack Compose (Material 3). [Try the interactive page](https://famel-svg.github.io/repforge-docs/) (in Portuguese).

**Features**
- Guided workouts: one-tap set logging, rest timer with notification, supersets, undo, PRs, warm-up/drop/failure sets, RPE, summary on finish.
- Weekly plan or A/B/C rotation: per-day routines, one-off rescheduling, templates (Full body, ABC, Upper/Lower) and progression rules (linear, double, time-based, deload).
- Progress: streak, 52-week activity map, weekly volume, sets per muscle with front/back body map, a recovery view, 1RM per exercise, body weight chart, workout history, weekly set range per muscle (comparison with the previous three weeks is Pro), and a notice after 5 workouts without a record.
- Library: offline catalog of 264 original exercises (pt-BR, with English names when the app language is English), search and filters, custom exercises.
- Backup: JSON export/import, automatic backup to a folder you choose, and CSV import from Strong, Hevy and FitNotes.
- Sharing: day, month or year summary as an image (Stories, Feed or Sticker; Light and Forge cards are Pro), and routines by QR code or link with no server involved.
- Home screen widget (Glance), Quick Settings tiles, optional training-day reminder, and a rest notification that logs the next set.
- RepForge Pro: one-time lifetime purchase through Google Play Billing. The free plan holds up to 5 routines. Pro adds unlimited routines, 1RM over 90 days and all time, sets per muscle vs the previous 3 weeks, body map by month and all time, progression suggestions, an RPE load hint, the plate calculator, and Light and Forge cards without the RepForge name.
- English and Brazilian Portuguese, per-app language.

**Architecture:** data / domain / presentation layers; Room v5 with migrations 1 to 5 and exported schemas (instrumented `MigrationTest`); DataStore; Navigation Compose; offline-first, with Play Billing as the only network use. 

**Status:** pre-launch (v2.0.0); Google Play release in preparation (closed testing). Source code is private.

**Author:** Rafael - [LinkedIn](https://www.linkedin.com/in/rafaeltanimoto/)

---

© Rafael. Screenshots and text in this repository: all rights reserved.
