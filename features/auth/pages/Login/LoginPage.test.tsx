import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('renderiza header e formulário de login', () => {
    render(<LoginPage />)

    expect(screen.getByText('Portal de Segurança')).toBeInTheDocument()
    expect(screen.getByText('Informe seus dados para entrar')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /e-mail/i })).toBeInTheDocument()
  })

  it('repassa onLoginSuccess para o LoginForm', async () => {
    const onLoginSuccess = jest.fn()
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginPage onLoginSuccess={onLoginSuccess} />)

    await user.click(screen.getByRole('button', { name: 'ENTRAR COM SSO' }))

    expect(onLoginSuccess).toHaveBeenCalledTimes(1)
  })
})
