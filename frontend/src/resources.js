import { ClipboardList, MapPin, Recycle, Users } from 'lucide-react'

const field = (key, label, options = {}) => ({ key, label, ...options })

export const statuses = ['Pendente', 'Em andamento', 'Concluída', 'Cancelada']
export const resources = {
  usuarios: {
    title: 'Usuários', singular: 'usuário', icon: Users,
    description: 'Cadastre e consulte as pessoas que participam da coleta seletiva.',
    fields: [
      field('nome', 'Nome', { required: true }),
      field('email', 'E-mail', { type: 'email', required: true }),
      field('telefone', 'Telefone', { type: 'tel' }),
    ],
  },
  'pontos-coleta': {
    title: 'Pontos de coleta', singular: 'ponto de coleta', icon: MapPin,
    description: 'Gerencie os locais de recebimento de materiais recicláveis.',
    fields: [
      field('nome', 'Nome', { required: true }),
      field('endereco', 'Endereço', { required: true }),
      field('cidade', 'Cidade', { required: true }),
      field('responsavel', 'Responsável'),
    ],
  },
  materiais: {
    title: 'Materiais', singular: 'material', icon: Recycle,
    description: 'Organize os tipos de materiais aceitos na coleta seletiva.',
    fields: [
      field('nome', 'Nome', { required: true }),
      field('descricao', 'Descrição', { type: 'textarea' }),
    ],
  },
  solicitacoes: {
    title: 'Solicitações', singular: 'solicitação', icon: ClipboardList,
    description: 'Registre coletas e acompanhe o andamento das solicitações.',
    fields: [
      field('usuario_id', 'Usuário', { source: 'usuarios', required: true }),
      field('ponto_id', 'Ponto de coleta', { source: 'pontos-coleta', required: true }),
      field('material_id', 'Material', { source: 'materiais', required: true }),
      field('quantidade', 'Quantidade', { type: 'number', required: true }),
    ],
    editFields: [field('status', 'Status', { options: statuses, required: true })],
    columns: [
      field('usuario', 'Usuário'), field('ponto_coleta', 'Ponto de coleta'),
      field('material', 'Material'), field('quantidade', 'Quantidade'),
      field('status', 'Status'),
    ],
  },
}
