import React, { useState } from 'react'
import './App.css'
import Loginform from './Components/Loginform.jsx'
import RegistrationForm from './Components/RegistrationForm.jsx'

function App() {
  const [submission, setSubmission] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const makeHandler = (type) => (data) => {
    console.log('makeHandler called:', type, data)
    setSubmission({ type, data })
    setConfirmed(false)
  }

  const confirm = () => setConfirmed(true)
  const cancel = () => {
    console.log('submission cancelled')
    setSubmission(null)
  }

  return (
    <div className="app-root">
      <div className="forms">
        <div style={{ marginRight: 20 }}>
          <Loginform onSubmit={makeHandler('login')} />
        </div>
        <div>
          <RegistrationForm onSubmit={makeHandler('register')} />
        </div>
      </div>

      {submission && !confirmed && (
        <div className="submission-prompt" style={{ marginTop: 20, border: '1px solid #ddd', padding: 12 }}>
          <strong>Review submission ({submission.type}):</strong>
          <pre style={{ textAlign: 'left', background: '#f8f8f8', padding: 8 }}>{JSON.stringify(submission.data, null, 2)}</pre>
          <div>
            <button onClick={confirm} style={{ marginRight: 8 }}>Confirm</button>
            <button onClick={cancel}>Cancel</button>
          </div>
        </div>
      )}

      {submission && confirmed && (
        <div className="submission-final" style={{ marginTop: 20 }}>
          <strong>Submission confirmed.</strong>
          <div style={{ textAlign: 'left', marginTop: 8 }}>
            <em>Type:</em> {submission.type}
            <pre style={{ background: '#f0f0f0', padding: 8 }}>{JSON.stringify(submission.data, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
