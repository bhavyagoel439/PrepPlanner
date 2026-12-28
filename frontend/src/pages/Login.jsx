function Login() {
  return (
    <div className="page login-page">
      <h1>Welcome Back!</h1>

      <p>Log in to continue your study journey.</p>

      <form className="login-form">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
        />

        <button type="submit">Login</button>

        <p>New to PrepPlanner? Create an account.</p>
      </form>
    </div>
  )
}

export default Login