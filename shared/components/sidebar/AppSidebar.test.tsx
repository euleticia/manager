import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppSidebar } from './AppSidebar'

describe('AppSidebar', () => {
  it('renderiza itens do menu quando aberto', () => {
    render(<AppSidebar open onClose={jest.fn()} />)

    expect(screen.getByText('Menu')).toBeInTheDocument()
    expect(screen.getByText('Token Mobile')).toBeInTheDocument()
    expect(screen.getByText('Gerenciador')).toBeInTheDocument()
    expect(screen.getByText('Usuário logado')).toBeInTheDocument()
  })

  it('chama onClose ao clicar no botão fechar', async () => {
    const onClose = jest.fn()
    const user = userEvent.setup()
    render(<AppSidebar open onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: 'Fechar menu' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('colapsa e expande seções do menu', async () => {
    const user = userEvent.setup()
    render(<AppSidebar open onClose={jest.fn()} />)

    const ferramenta03Button = screen.getByRole('button', { name: 'Ferramenta 03' })
    expect(screen.getByText('opção B')).toBeVisible()

    await user.click(ferramenta03Button)
    expect(screen.queryByText('opção B')).not.toBeInTheDocument()

    await user.click(ferramenta03Button)
    expect(screen.getByText('opção B')).toBeVisible()
  })

  it('permite clicar em subitem do menu', async () => {
    const user = userEvent.setup()
    render(<AppSidebar open onClose={jest.fn()} />)

    const opcaoA = screen.getByRole('button', { name: 'opção A' })
    await user.click(opcaoA)

    expect(opcaoA).toBeInTheDocument()
  })

  it('renderiza botão SAIR', () => {
    render(<AppSidebar open onClose={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'SAIR' })).toBeInTheDocument()
    expect(screen.getByText('nome@email.com')).toBeInTheDocument()
  })
})
