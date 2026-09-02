import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmSettingsModal } from './ConfirmSettingsModal'

const defaultProps = {
  open: true,
  onClose: jest.fn(),
  onConfirm: jest.fn(),
  title: 'Confirmar alteração',
  description: 'Esta ação alterará a configuração.',
  field: { label: 'Configuração 1', value: '100' },
  confirmQuestion: 'Deseja confirmar?',
}

describe('ConfirmSettingsModal', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('não renderiza conteúdo quando fechado', () => {
    render(
      <ConfirmSettingsModal
        {...defaultProps}
        open={false}
      />,
    )

    expect(screen.queryByText('Confirmar alteração')).not.toBeInTheDocument()
  })

  it('renderiza conteúdo do modal quando aberto', () => {
    render(<ConfirmSettingsModal {...defaultProps} />)

    expect(screen.getByText('Confirmar alteração')).toBeInTheDocument()
    expect(screen.getByText('ATENÇÃO:')).toBeInTheDocument()
    expect(screen.getByText('Esta ação alterará a configuração.')).toBeInTheDocument()
    expect(screen.getByText('Deseja confirmar?')).toBeInTheDocument()
    expect(screen.getByLabelText('Configuração 1')).toHaveValue('100')
  })

  it('chama onConfirm ao clicar em CONFIRMAR', async () => {
    const onConfirm = jest.fn()
    const user = userEvent.setup()
    render(
      <ConfirmSettingsModal
        {...defaultProps}
        onConfirm={onConfirm}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'CONFIRMAR' }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('chama onClose ao clicar em CANCELAR', async () => {
    const onClose = jest.fn()
    const user = userEvent.setup()
    render(
      <ConfirmSettingsModal
        {...defaultProps}
        onClose={onClose}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'CANCELAR' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('chama onFieldChange ao editar o campo', async () => {
    const onFieldChange = jest.fn()
    const user = userEvent.setup()
    render(
      <ConfirmSettingsModal
        {...defaultProps}
        onFieldChange={onFieldChange}
      />,
    )

    await user.type(screen.getByLabelText('Configuração 1'), '5')

    expect(onFieldChange).toHaveBeenCalled()
  })
})
