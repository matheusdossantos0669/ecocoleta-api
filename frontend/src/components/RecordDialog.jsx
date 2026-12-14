import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

export default function RecordDialog({ title, fields, record, options, onClose, onSave }) {
  const dialog = useRef(null)
  const submitting = useRef(false)
  const deleting = !fields
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (submitting.current) return
    const form = new FormData(event.currentTarget)
    const payload = {}

    for (const field of fields || []) {
      const value = String(form.get(field.key) ?? '').trim()
      const number = Number(value)
      if (field.required && !value) {
        setError(`Preencha o campo ${field.label}.`)
        return
      }
      if (field.type === 'number' && (!Number.isFinite(number) || number <= 0)) {
        setError('Informe uma quantidade maior que zero.')
        return
      }
      payload[field.key] = field.source || field.type === 'number' ? number : value
    }

    submitting.current = true
    setBusy(true)
    setError('')
    try {
      await onSave(payload)
    } catch (failure) {
      setError(failure.message)
      setBusy(false)
      submitting.current = false
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault()
      if (!submitting.current) onClose()
    }}>
      <div className="dialog-heading">
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className="icon-button" aria-label="Fechar" onClick={onClose} disabled={busy}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <form onSubmit={submit}>
        {deleting && <p>Confirma a exclusão de <strong>{record.nome || `Solicitação nº ${record.id}`}</strong>?</p>}
        <fieldset disabled={busy}>
          {fields?.map((field) => {
            const input = { id: field.key, name: field.key, required: field.required, defaultValue: record?.[field.key] ?? '' }
            return (
              <div className="form-field" key={field.key}>
                <label htmlFor={field.key}>{field.label}{field.required ? '' : ' (opcional)'}</label>
                {field.source || field.options ? (
                  <select {...input}>
                    <option value="" disabled>Selecione</option>
                    {field.source
                      ? options[field.source].map(({ id, nome, email, cidade }) => (
                        <option key={id} value={id}>{nome}{email || cidade ? ` · ${email || cidade}` : ''}</option>
                      ))
                      : field.options.map((value) => <option key={value}>{value}</option>)}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea {...input} rows={3} />
                ) : (
                  <input {...input} type={field.type || 'text'}
                    step={field.type === 'number' ? 'any' : undefined} />
                )}
              </div>
            )
          })}
        </fieldset>
        {error && <p role="alert" className="feedback error">{error}</p>}
        <div className="dialog-actions">
          <button type="button" onClick={onClose} disabled={busy}>Cancelar</button>
          <button type="submit" className={deleting ? 'danger' : 'primary'} disabled={busy}>
            {busy ? 'Enviando…' : deleting ? 'Excluir' : 'Salvar'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
