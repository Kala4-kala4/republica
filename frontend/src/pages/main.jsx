import { useState, useEffect } from "react"
import api from '../api'
import {Note} from '../components/note'
import {Poll} from '../components/poll'
import { Header } from "../components/header"
import '../static/css/style.css'
import '../static/css/main.css'


export function MainPage(){

    const [polls, setPolls] = useState([])
    const [question, setQuestion] = useState('')
    const [title, setTitle] = useState('')
    const [choiceTexts, setChoiceTexts] = useState(['',])

    useEffect(() =>{
        setTimeout(getPolls, 3000)
    })
    useEffect(() =>{
        getPolls()
    }, [])

    const getPolls = () => {
        api.get('/api/polls/').then((res) => res.data).then((data) => setPolls(data)).catch((err) => console.log(err))
    }
    const deletePoll = (id) => {
        api.delete(`/api/polls/delete/${id}`).then((res) =>{
            if (res.status === 204){
                alert('Poll was deleted')
            }
            else{
                alert('Failed to delete poll')
            }
        }).catch((error) => alert(error))
        getPolls()
    }
    const createPoll = (e) => {
        e.preventDefault()
        api.post('api/polls/', {title, question}).then((res) => {
            if (res.status === 201){
                alert('New poll was created')
            }
            else{
                alert('Failed to create a new poll')
            }
            console.log(res.data.id)
            const index = res.data.id
            choiceTexts.map((choiceText) => 
                api.post(`api/choices/${index}`, {choiceText}).then((resChoice) => {
                    if (resChoice.status === 201){
                        alert('New choice was created')
                    }
                    else{
                        alert('Failed to create a new choice')
                    }
                }).catch((errChoice) => alert(errChoice))
            )
        }).catch((err) => alert(err))
        getPolls()
    }

    const newChoice = (e) =>{
        const contain = document.querySelector('.choicesContainer').children
        let index = 0
        for (let i=0; i<contain.length; i++){
            if (contain[i]==e.target){
                index = i
                break
            }
        }
        let arr = choiceTexts
        arr[index] = e.target.value
        setChoiceTexts(arr);
        console.log(index, e.target, choiceTexts)
    }

    return(
        <>
            <Header />
            <h2 >Это главная страница</h2>
            <a href="/login" class='loginMainA'>Для доступа к функционалу сайта нужно авторизоваться!</a>
            <form onSubmit={createPoll}>
                <label htmlFor='title'>Title:</label>
                <br />
                <input type='text' id='title' name='title' required onChange={(e) => setTitle(e.target.value)} value={title} />
                <br />
                <label htmlFor='question'>Question:</label>
                <br />
                <textarea id='question' name='question' required onChange={(e) => setQuestion(e.target.value)} value={question} />
                <br />
                <label htmlFor='choice'>Choice:</label>
                <br />
                <div class="choicesContainer">
                {choiceTexts.map((choiceText) => 
                    <>
                        <textarea required onChange={newChoice}/>
                    </>
                )}
                </div>
                
                <button type='submit' >Отправить </button>
            </form>
            <div>
                <h2>Polls</h2>
                {polls.map((poll) => <Poll poll={poll} onDelete={deletePoll} key={poll.id} />)}
            </div>
        </>
    )
}