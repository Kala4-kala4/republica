import { useState, useEffect } from "react"
import api from '../api'
import {Poll} from '../components/poll'
import { Header } from "../components/header"
import '../static/css/style.css'
import '../static/css/main.css'


export function MainPage(){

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

    return(
        <>
            <Header />
            <div class='PollsContainer'>
                {polls.map((poll) => 
                    <Poll poll={poll} onDelete={deletePoll} key={poll.id} choices={choices.filter(choice => choice.poll==poll.id)} votes={votes.filter(vote => vote.poll==poll.id)} user = {user} getData={getData}/>
                )}
            </div>
        </>
    )
}