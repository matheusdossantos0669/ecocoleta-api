const path = require('node:path')
const fs = require('node:fs')

const webDir = path.join(__dirname, 'frontend', 'dist')
if (!fs.existsSync(path.join(webDir, 'index.html'))) {
  console.error('Interface compilada ausente. Extraia novamente o ZIP completo.')
  process.exit(1)
}

process.env.PORT ||= '3001'
process.env.ECOCOLETA_WEB_DIR = webDir
process.env.ECOCOLETA_HOST = '127.0.0.1'
const address = 'http://127.0.0.1:' + process.env.PORT
process.once('uncaughtException', (error) => {
  if (error.code !== 'EADDRINUSE') throw error
  console.error('A porta ' + process.env.PORT + ' está ocupada. Feche a instância anterior ou escolha outra porta com $env:PORT.')
  process.exitCode = 1
})
process.chdir(path.join(__dirname, 'backend'))
require('./backend/src/server')
console.log('Abra o EcoColeta em ' + address + '/painel/')