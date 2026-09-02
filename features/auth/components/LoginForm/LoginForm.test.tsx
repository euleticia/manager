import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('renderiza campos e botões de login', () => {
    render(<LoginForm />)

    expect(screen.getByRole('textbox', { name: /e-mail/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^Senha/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ENTRAR' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ENTRAR COM SSO' })).toBeInTheDocument()
  })

  it('permite digitar e-mail e senha', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginForm />)

    await user.type(screen.getByRole('textbox', { name: /e-mail/i }), 'user@test.com')
    await user.type(screen.getByLabelText(/^Senha/), 'secret123')

    expect(screen.getByRole('textbox', { name: /e-mail/i })).toHaveValue('user@test.com')
    expect(screen.getByLabelText(/^Senha/)).toHaveValue('secret123')
  })

  it('alterna visibilidade da senha', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginForm />)

    const passwordInput = screen.getByLabelText(/^Senha/)
    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    expect(passwordInput).toHaveAttribute('type', 'text')

    await user.click(screen.getByRole('button', { name: 'Ocultar senha' }))
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('chama onLoginSuccess após submit', async () => {
    const onLoginSuccess = jest.fn()
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginForm onLoginSuccess={onLoginSuccess} />)

    await user.click(screen.getByRole('button', { name: 'ENTRAR' }))

    expect(onLoginSuccess).not.toHaveBeenCalled()
    jest.advanceTimersByTime(1500)

    await waitFor(() => {
      expect(onLoginSuccess).toHaveBeenCalledTimes(1)
    })
  })

  it('chama onLoginSuccess ao clicar em SSO', async () => {
    const onLoginSuccess = jest.fn()
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginForm onLoginSuccess={onLoginSuccess} />)

    await user.click(screen.getByRole('button', { name: 'ENTRAR COM SSO' }))

    expect(onLoginSuccess).toHaveBeenCalledTimes(1)
  })

  it('desabilita o botão ENTRAR durante o loading', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<LoginForm />)

    const submitButton = screen.getByRole('button', { name: 'ENTRAR' })
    await user.click(submitButton)

    expect(submitButton).toBeDisabled()
  })
})
