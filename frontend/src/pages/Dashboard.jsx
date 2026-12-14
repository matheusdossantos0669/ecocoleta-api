import { ArrowDownRight, ArrowRight, Leaf } from 'lucide-react'
import { resources, statuses } from '../resources'
import { useLists } from '../services/useLists'
import { DataTable, Feedback, Status } from '../components/DataView'

const keys = Object.keys(resources)
const requestColumns = resources.solicitacoes.columns.filter(({ key }) => key !== 'quantidade')

export default function Dashboard() {
  const { data, loading, error, reload } = useLists(keys)
  const requests = data?.solicitacoes

  return (
    <>
      <header className="hero">
        <div>
          <p className="eyebrow">PAINEL DE GESTÃO</p>
          <h1>Visão geral</h1>
          <p>Acompanhe os cadastros e o andamento das coletas em um só lugar.</p>
        </div>
        <Leaf className="hero-leaf" size={148} strokeWidth={0.8} aria-hidden="true" />
      </header>
      <Feedback loading={loading} error={error} retry={reload} />
      {data && (
        <>
          <div className="metrics">
            {keys.map((key) => {
              const { title, icon: Icon } = resources[key]
              return (
                <a className="metric" href={'#' + key} key={key}>
                  <span className="metric-icon"><Icon size={20} aria-hidden="true" /></span>
                  <ArrowDownRight className="metric-arrow" size={17} aria-hidden="true" />
                  <strong>{data[key].length.toLocaleString('pt-BR')}</strong>
                  <span>{title}</span>
                </a>
              )
            })}
          </div>
          <div className="dashboard-details">
            <section className="panel">
              <div className="panel-heading">
                <h2>Solicitações recentes</h2>
                <a href="#solicitacoes">Ver todas <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
              <DataTable title="Solicitações recentes" records={requests.slice(0, 5)}
                columns={requestColumns} empty="Ainda não há solicitações de coleta." />
            </section>
            <section className="panel">
              <div className="panel-heading"><h2>Por status</h2></div>
              <ul className="status-list">
                {statuses.map((status) => (
                  <li key={status}><Status value={status} /><strong>{requests.filter((item) => item.status === status).length.toLocaleString('pt-BR')}</strong></li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </>
  )
}
