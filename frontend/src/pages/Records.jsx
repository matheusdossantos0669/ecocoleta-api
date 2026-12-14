import { useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { resources } from '../resources'
import { request } from '../services/api'
import { useLists } from '../services/useLists'
import { DataTable, Feedback } from '../components/DataView'
import RecordDialog from '../components/RecordDialog'

export default function Records({ resource }) {
  const config = resources[resource]
  const [dialog, setDialog] = useState(null)
  const [message, setMessage] = useState('')
  const keys = useMemo(() => [resource], [resource])
  const sources = useMemo(() => config.fields.flatMap(({ source }) => source ? [source] : []), [config])
  const { data, error, loading, reload } = useLists(keys)
  const dependencies = useLists(sources)
  const creating = dialog?.mode === 'create'
  const missing = creating && sources.length
    ? sources.filter((source) => dependencies.data?.[source].length === 0)
    : []
  const deleting = dialog?.mode === 'delete'

  async function save(payload) {
    const method = deleting ? 'DELETE' : creating ? 'POST' : config.editFields ? 'PATCH' : 'PUT'
    const path = '/' + resource + (creating ? '' : '/' + dialog.record.id)
    const result = await request(path, { method, data: deleting ? undefined : payload })
    setDialog(null)
    setMessage(result.mensagem || 'Alteração salva com sucesso.')
    reload()
  }

  const title = deleting ? `Excluir ${config.singular}`
    : creating ? `Cadastrar ${config.singular}`
    : config.editFields ? 'Atualizar status' : `Editar ${config.singular}`
  const pendingOptions = creating && sources.length > 0 && !dependencies.data

  return (
    <>
      <header className="page-header with-action">
        <div><h1>{config.title}</h1><p>{config.description}</p></div>
        <button type="button" className="primary" disabled={loading || !!error} onClick={() => {
          if (sources.length) dependencies.reload()
          setDialog({ mode: 'create' })
        }}>
          <Plus size={18} aria-hidden="true" />Cadastrar
        </button>
      </header>
      <div role="status">{message && <p className="feedback success">{message}</p>}</div>
      {pendingOptions && (
        <Feedback loading={dependencies.loading} error={dependencies.error} retry={dependencies.reload} />
      )}
      {missing.length > 0 && (
        <div className="feedback">
          <p>Antes de criar uma solicitação, cadastre pelo menos um registro em cada seção abaixo.</p>
          <ul>{missing.map((source) => <li key={source}><a href={'#' + source}>{resources[source].title}</a></li>)}</ul>
        </div>
      )}
      {(pendingOptions || missing.length > 0) && <button type="button" onClick={() => setDialog(null)}>Cancelar cadastro</button>}
      <Feedback loading={loading} error={error} retry={reload} />
      {data && <section className="panel">
        <div className="panel-heading">
          <h2>Registros</h2>
          <span>{data[resource].length.toLocaleString('pt-BR')}</span>
        </div>
        <DataTable title={config.title} records={data[resource]} columns={config.columns || config.fields}
          actions={(record) => (
            <>
              <button type="button" className="icon-button" aria-label={`${config.editFields ? 'Atualizar status de' : 'Editar'} ${record.nome || '#' + record.id}`}
                title={config.editFields ? 'Atualizar status' : 'Editar'} onClick={() => setDialog({ mode: 'edit', record })}>
                <Pencil size={16} aria-hidden="true" />
              </button>
              <button type="button" className="icon-button remove" aria-label={`Excluir ${record.nome || '#' + record.id}`}
                title="Excluir" onClick={() => setDialog({ mode: 'delete', record })}>
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </>
          )} />
      </section>}
      {dialog && !pendingOptions && missing.length === 0 && (
        <RecordDialog title={title} record={dialog.record} options={dependencies.data}
          fields={deleting ? undefined : (creating ? config.fields : config.editFields || config.fields)}
          onClose={() => setDialog(null)} onSave={save} />
      )}
    </>
  )
}
