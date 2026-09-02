import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppLayout } from './AppLayout'

describe('AppLayout', () => {
  it('renderiza header e conteúdo filho', () => {
    render(
      <AppLayout>
        <div>Conteúdo da página</div>
      </AppLayout>,
    )

    expect(screen.getByText('Portal de Segurança')).toBeInTheDocument()
    expect(screen.getByText('Conteúdo da página')).toBeInTheDocument()
  })

  it('abre a sidebar ao clicar no menu', async () => {
    const user = userEvent.setup()
    render(
      <AppLayout>
        <div>Conteúdo</div>
      </AppLayout>,
    )

    expect(screen.queryByText('Menu')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))

    expect(screen.getByText('Menu')).toBeInTheDocument()
  })
})
