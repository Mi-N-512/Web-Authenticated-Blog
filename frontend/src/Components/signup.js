import { useState } from 'react'
import axios from '../api'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()
        axios.post('/signup', {
            name,
            email,
            password
        })
            .then(response => {
                alert(response.data.result)
                navigate('/login')
            })
            .catch(error => {
                console.error('Signup error.', error)
                alert('Something went wrong.')
            })
    }

    return (
        <form onSubmit={handleSignup}>
            <div>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label>Email:</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <label>Password:</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div>
                <button type="submit">Sign Up</button>
            </div>
        </form>
    )
}

export default Signup