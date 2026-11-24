import React from 'react'

function Login() {
  return (
    <div> 
        <div>
        <p>kullanıcı adı:</p>
        <input type="text" />
        </div>
        <div>
        <p>şifre:</p>
        <input type="password"  />
        </div>
       <button>Giriş Yap</button> 
        
    </div>
  )
}

export default Login