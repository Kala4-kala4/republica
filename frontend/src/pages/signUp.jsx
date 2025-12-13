import { useState } from "react";
import api from "../api"
import {useNavigate} from "react-router-dom"
import {ACCESS_TOKEN, REFRESH_TOKEN} from "../constants"



export function SignUp(){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (event) => {
        setLoading(true);
        event.preventDefault();
        localStorage.clear()
        try {
            const res = await api.post('/api/user/register/', { username, password });
            navigate("/login")
        } catch (error) {
            alert(error)
        }finally {
            setLoading(false)
        }
    };

    return(
        <form onSubmit={ handleSubmit}>
            <h1>SignUp</h1>
            <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
            <input type='text' value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <button type='submit'>Зарегистрироваться</button>
            <a href='/login'>Войти</a>
        </form>
    )
}