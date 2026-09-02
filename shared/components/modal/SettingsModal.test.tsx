import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SettingsModal } from './SettingsModal'

const defaultFields = [
  { id: 'field-1', label: 'Campo 1', value: 'valor-1' },
  { id: 'field-2', label: 'Campo 2', placeholder: 'Digite aqui' },
]

describe('SettingsModal', () => {
  it('não renderiza conteúdo quando fechado', () => {
    render(
      <SettingsModal
        open={false}
        onClose={jest.fn()}
        title="Configurações"
        fields={defaultFields}
      />,
    )

    expect(screen.queryByText('Configurações')).not.toBeInTheDocument()
  })

  it('renderiza título e campos quando aberto', () => {
    render(
      <SettingsModal
        open
        onClose={jest.fn()}
        title="Configurações Token Mobile"
        fields={defaultFields}
      />,
    )

    expect(screen.getByText('Configurações Token Mobile')).toBeInTheDocument()
    expect(screen.getByLabelText('Campo 1')).toHaveValue('valor-1')
    expect(screen.getByLabelText('Campo 2')).toBeInTheDocument()
  })

  it('chama onClose ao clicar em FECHAR', async () => {
    const onClose = jest.fn()
    const user = userEvent.setup()
    render(
      <SettingsModal
        open
        onClose={onClose}
        title="Configurações"
        fields={defaultFields}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'FECHAR' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('chama onFieldChange ao editar campo', async () => {
    const onFieldChange = jest.fn()
    const user = userEvent.setup()
    render(
      <SettingsModal
        open
        onClose={jest.fn()}
        title="Configurações"
        fields={defaultFields}
        onFieldChange={onFieldChange}
      />,
    )

    await user.clear(screen.getByLabelText('Campo 1'))
    await user.type(screen.getByLabelText('Campo 1'), 'novo')

    expect(onFieldChange).toHaveBeenCalled()
  })

  it('renderiza links de edição e executa onClick', async () => {
    const onEdit = jest.fn()
    const user = userEvent.setup()
    render(
      <SettingsModal
        open
        onClose={jest.fn()}
        title="Configurações"
        fields={defaultFields}
        editLinks={[{ id: 'edit-1', label: 'EDITAR CAMPO', onClick: onEdit }]}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'EDITAR CAMPO' }))

    expect(onEdit).toHaveBeenCalledTimes(1)
  })
})
