import { useState } from "react";
import api from "../api"
import {useNavigate} from "react-router-dom"
import { Header } from "../components/header";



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
        <>
            <Header />
            <div class='loginContainer'>
                <h1 class='h1Style'>Регистрация</h1>
                <form onSubmit={ handleSubmit}>
                    <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
                    <input type='text' value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                    <button type='submit' class='btn_green'>Зарегистрироваться</button>
                    <a href='/login' class='loginA'>Есть аккаунт? Войти</a>
                </form>
            </div>
        </>
    )
}