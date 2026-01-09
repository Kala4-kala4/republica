import { useState } from "react";
import api from "../api"
import {useNavigate} from "react-router-dom"
import {ACCESS_TOKEN, REFRESH_TOKEN} from "../constants"
import { Header, HeaderNoLogin } from "../components/header";
import '../static/css/login.css'



export function Login(){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (event) => {
        setLoading(true);
        event.preventDefault();

        try {
            const res = await api.post('/api/token/', { username, password });
            localStorage.setItem(ACCESS_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
            navigate("/")
        } catch (error) {
            alert(error)
        }finally {
            setLoading(false)
        }
    };

    return(
        <>
        <HeaderNoLogin />
        <div class='loginContainer'>
            <h1 class='h1Style login'>Вход</h1>
            <form onSubmit={ handleSubmit}>
                <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
                <input type='text' value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                <button type='submit' class='btn_green'>Войти</button>
                <a href='/signUp' class='loginA'>Нет аккаунта? Зарегистрироваться</a>
            </form>
        </div>
        </>
    )
}