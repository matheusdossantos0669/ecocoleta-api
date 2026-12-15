# EcoColeta · Sprint 2

A interface React e a API Express com SQLite funcionam juntas no endereço local do EcoColeta. Extraia todo o ZIP antes de iniciar.

## Iniciar no Windows

Abra um terminal PowerShell na pasta EcoColeta, onde está este README. Use Node.js 22 LTS (22.12 ou superior na linha 22) e npm.

```powershell
npm ci --prefix backend
npm start
```

Deixe o terminal aberto. Acesse http://127.0.0.1:3001/painel/. O Swagger fica em http://127.0.0.1:3001/api-docs/.

Se a porta 3001 estiver ocupada, feche a execução anterior ou rode `$env:PORT = '3002'` antes de `npm start`. Abra o endereço exibido no terminal.

O banco é criado em backend/src/database/ecocoleta.db. Se você já tem cadastros em outra cópia, pare a API daquela cópia e copie esse arquivo para o mesmo caminho nesta versão antes de iniciar. Guarde a cópia anterior.

## Código-fonte

- backend/ contém a API, as rotas e o código que inicializa o SQLite.
- frontend/ contém o código React/Vite, e frontend/dist/ traz a interface pronta para executar.

Para recompilar a interface integrada a partir da raiz, use:

```powershell
npm ci --prefix frontend
$env:VITE_API_URL = '/'
npm run build --prefix frontend -- --base ./
Remove-Item Env:VITE_API_URL
```