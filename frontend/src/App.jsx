import { useEffect, useState } from 'react'
import { Info, LayoutDashboard, Recycle } from 'lucide-react'
import { resources } from './resources'
import Dashboard from './pages/Dashboard'
import Records from './pages/Records'

const navigation = [
  ['painel', { title: 'Visão geral', icon: LayoutDashboard }],
  ...Object.entries(resources),
  ['sobre', { title: 'Sobre', icon: Info }],
]
const currentPage = () => window.location.hash.slice(1) || 'painel'

export default function App() {
  const [route, setRoute] = useState(currentPage)
  const page = navigation.some(([key]) => key === route) ? route : 'painel'

  useEffect(() => {
    const navigate = () => setRoute(currentPage())
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  return (
    <div className="shell">
      <a className="skip" href="#conteudo" onClick={(event) => {
        event.preventDefault()
        document.getElementById('conteudo').focus()
      }}>Ir para o conteúdo</a>
      <aside className="sidebar">
        <a className="brand" href="#painel">
          <span className="brand-icon"><Recycle size={24} aria-hidden="true" /></span>
          <span>EcoColeta<small>Gestão da coleta seletiva</small></span>
        </a>
        <nav aria-label="Menu principal">
          {navigation.map(([key, { title, icon: Icon }]) => (
            <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined}>
              <Icon size={19} aria-hidden="true" />{title}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">Projeto acadêmico · ODS 11</div>
      </aside>
      <main id="conteudo" tabIndex={-1}>
        {page === 'painel' && <Dashboard />}
        {resources[page] && <Records key={page} resource={page} />}
        {page === 'sobre' && (
          <>
            <header className="page-header"><h1>Sobre o EcoColeta</h1></header>
            <section className="panel about">
              <h2>Coleta seletiva e cidades sustentáveis</h2>
              <p>O EcoColeta é um projeto acadêmico que reúne usuários, pontos de coleta e materiais recicláveis para organizar solicitações de coleta seletiva.</p>
              <p>O projeto se relaciona ao Objetivo de Desenvolvimento Sustentável 11, Cidades e Comunidades Sustentáveis, ao propor uma ferramenta para apoiar a gestão de resíduos.</p>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
