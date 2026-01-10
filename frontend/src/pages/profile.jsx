import { useState, useEffect } from "react"
import api from '../api'
import { Header } from "../components/header"
import {Poll} from '../components/poll'
import '../static/css/profile.css'

export function Profile(){

    const [polls, setPolls] = useState([])
    const [choices, setChoices] = useState([])
    const [votes, setVotes] = useState([])
    const [user, setUser] = useState(null)

    useEffect(() =>{
        getData()
    }, [])

    const getData = () => {
        api.get('/api/user/profile/').then((res) => res.data).then((data) => setUser(data)).catch((err) => console.log(err))
        api.get('/api/polls/').then((res) => res.data).then((data) => setPolls(data)).catch((err) => window.location.href = '/login')
        api.get('/api/choices/').then((res) => res.data).then((data) => setChoices(data)).catch((err) => console.log(err))
        api.get('/api/votes/').then((res) => res.data).then((data) => setVotes(data)).catch((err) => console.log(err))
    }
    const deletePoll = (id) => {
        api.delete(`/api/polls/delete/${id}`).then((res) =>{
            if (res.status === 204){
                console.log('Poll was deleted')
                getData()
            }
            else{
                alert('Failed to delete poll')
            }
        }).catch((error) => alert(error))
    }

    return (
        <>
            <Header />
            <div class='ProfileContainer'>
                <h1 class='h1Style'>Имя аккаунта: {user ? user.username : "Загрузка..."}</h1>
                <h1 class='h1Style'>Количество пройденных голосований: {user ? votes.filter(vote => vote.user == user.id).length : "Загрузка..."}</h1>
                <h1 class='h1Style'>Количество созданных голосований: {user ? polls.filter(poll => poll.author == user.id).length : "Загрузка..."}</h1>
                <a href='/logout/' class='profileA text'>
                    <img src='/exit.svg' /> Выйти
                </a>
            </div>
            <h2 class='h2Style profile'>Ваши голосования:</h2>
            <div class='PollsContainer'>
                {user ? polls.filter(poll => poll.author == user.id).map((poll) => 
                    <Poll poll={poll} onDelete={deletePoll} key={poll.id} choices={choices.filter(choice => choice.poll==poll.id)} votes={votes.filter(vote => vote.poll==poll.id)} user = {user} getData={getData}/>
                ): "Загрузка..."}
            </div>
            <h2 class='h2Style profile'>Ваши голоса:</h2>
            <div class='PollsContainer'>
                {user ? polls.filter(poll => votes.filter(vote => vote.user == user.id).some(vote => vote.poll == poll.id)).map((poll) => 
                    <Poll poll={poll} onDelete={deletePoll} key={poll.id} choices={choices.filter(choice => choice.poll==poll.id)} votes={votes.filter(vote => vote.poll==poll.id)} user = {user} getData={getData}/>
                ): "Загрузка..."}
            </div>
        </>
    )
}