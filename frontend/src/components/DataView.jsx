export function Feedback({ loading, error, retry }) {
  if (loading) return <p className="feedback" role="status">Carregando dados…</p>
  if (!error) return null
  return (
    <div className="feedback error">
      <span role="alert">{error}</span>
      <button type="button" onClick={retry}>Tentar novamente</button>
    </div>
  )
}

const statusStyles = {
  Pendente: 'pending',
  'Em andamento': 'progress',
  Concluída: 'done',
  Cancelada: 'canceled',
}

export function Status({ value }) {
  return <span className={`status ${statusStyles[value] || ''}`}>{value}</span>
}

export function DataTable({ title, records, columns, actions, empty }) {
  if (!records.length) return <p className="empty">{empty || 'Nenhum registro cadastrado.'}</p>
  return (
    <div className="table-scroll" role="region" aria-label={title} tabIndex={0}>
      <table aria-label={title}>
        <thead><tr>
          {columns.map(({ key, label }) => <th key={key} scope="col">{label}</th>)}
          {actions && <th scope="col">Ações</th>}
        </tr></thead>
        <tbody>{records.map((record) => (
          <tr key={record.id}>
            {columns.map(({ key }) => (
              <td key={key}>{key === 'status'
                ? <Status value={record[key]} />
                : typeof record[key] === 'number'
                  ? record[key].toLocaleString('pt-BR')
                  : record[key] || '—'}</td>
            ))}
            {actions && <td><div className="row-actions">{actions(record)}</div></td>}
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}
