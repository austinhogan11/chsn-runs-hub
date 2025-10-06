import { supabase } from '../lib/supabaseClient'

export default function Login() {
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) console.error('Error logging in with Google:', error.message)
  }

  return (
    <div className="login-page">
      <div className="login-wrap">
        <h1 className="login-heading">CHSN Runs Hub</h1>
        <div className="login-glow" />
        <div className="login-card">
          <button onClick={handleGoogleLogin} className="manual-btn full">
            <span className="gicon">G</span>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  )
}
