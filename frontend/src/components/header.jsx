import '../static/css/header.css'
import {useState, useEffect} from 'react'
import api from "../api"
import { ACCESS_TOKEN } from "../constants";


export function HeaderNoLogin(){
    return(
        <header className="header">
            <h2><a href="/" className='header-logo'>Republicans</a></h2> 
            <a href="/login/"><button className='btn_white loginHeader'>Войти/Зарегистрироваться</button></a>
        </header>
    )
}

export function HeaderLogged(){
    const [userData, setUserData] = useState(null);

    const fetchUserData = async () => {
        try {
            const response = await api.get("/api/user/profile/")
            setUserData(response.data)
        } catch (error) {
            console.error("Error fetching user data:", error)
            const storedUser = localStorage.getItem("user")
        if (storedUser) {
            setUserData({ username: storedUser })
        }
        }
        console.log(userData)
        await Performance.all(response)
        if (userData==null){
            window.location.href = '/login'
        }
    }

    useEffect(() => {
        fetchUserData()
    }, [])
    
    return(
        <header className="header">
            <h2><a href="/" className='header-logo'>Republicans</a></h2>
            <div class='HeadBtnCont'>
                <a href='/'><div class='btn_white_pro btn_text'>Голосования</div></a>
                <a href='/'><div class='btn_white_pro btn_text'>Создать голосование</div></a>
                <a href='/login'><div class='btn_white_pro btn_text'>Вход/Регистрация</div></a>
            </div>
            <div class="header-icons">
                <div class="username"><a href='/login/'>{userData ? userData.username : "Загрузка..."}</a></div>
            </div>
        </header>
    )
}

export function Header(){
    const token = localStorage.getItem(ACCESS_TOKEN);

    if(!token){
        return(<HeaderNoLogin/>)
    }
    else {
        return(<HeaderLogged/>)
    }

}