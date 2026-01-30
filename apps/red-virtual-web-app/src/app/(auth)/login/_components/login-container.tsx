'use client'

import { useState } from 'react'

import ForgotPasswordForm from './forgot-password/form'
import { WithForgotPasswordForm } from './forgot-password/schema'
import LogInForm from './login/form'
import { WithLoginForm } from './login/schema'

export default function LoginContainer() {
  const [isForgotPassword, setIsForgotPassword] = useState(false)

  const handleForgotPassword = () => {
    setIsForgotPassword(true)
  }

  const handleBackToLogin = () => {
    setIsForgotPassword(false)
  }

  return (
    <>
      {isForgotPassword ? (
        <WithForgotPasswordForm>
          <ForgotPasswordForm onBackToLogin={handleBackToLogin} />
        </WithForgotPasswordForm>
      ) : (
        <WithLoginForm>
          <LogInForm onForgotPassword={handleForgotPassword} />
        </WithLoginForm>
      )}
    </>
  )
}
