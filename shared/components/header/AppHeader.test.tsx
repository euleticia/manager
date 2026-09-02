import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppHeader } from './AppHeader'

describe('AppHeader', () => {
  it('renderiza o título do portal', () => {
    render(<AppHeader onMenuClick={jest.fn()} />)

    expect(screen.getByText('Portal de Segurança')).toBeInTheDocument()
  })

  it('chama onMenuClick ao clicar no botão de menu', async () => {
    const onMenuClick = jest.fn()
    const user = userEvent.setup()
    render(<AppHeader onMenuClick={onMenuClick} />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))

    expect(onMenuClick).toHaveBeenCalledTimes(1)
  })
})
