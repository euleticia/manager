import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'

function renderAtPath(path: string) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('App', () => {
  it('renderiza a página de login na rota raiz', () => {
    renderAtPath('/')

    expect(screen.getByText('Informe seus dados para entrar')).toBeInTheDocument()
  })

  it('renderiza TokenMobileManager na rota /token-mobile', () => {
    renderAtPath('/token-mobile')

    expect(screen.getByText('Gerenciador Token Mobile')).toBeInTheDocument()
  })

  it('redireciona rotas desconhecidas para login', () => {
    renderAtPath('/rota-inexistente')

    expect(screen.getByText('Informe seus dados para entrar')).toBeInTheDocument()
  })

  it('navega para token-mobile após login via SSO', async () => {
    const user = userEvent.setup()
    renderAtPath('/')

    await user.click(screen.getByRole('button', { name: 'ENTRAR COM SSO' }))

    expect(screen.getByText('Gerenciador Token Mobile')).toBeInTheDocument()
  })
})
