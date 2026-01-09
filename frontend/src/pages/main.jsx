import { useState, useEffect } from "react"
import api from '../api'
import {Note} from '../components/note'
import {Poll} from '../components/poll'
import { Header } from "../components/header"
import '../static/css/style.css'
import '../static/css/main.css'


export function MainPage(){

    const [polls, setPolls] = useState([])
    const [choices, setChoices] = useState([])
    const [votes, setVotes] = useState([])
    const [user, setUser] = useState(null)
    const [question, setQuestion] = useState('')
    const [title, setTitle] = useState('')
    const [choiceTexts, setChoiceTexts] = useState(['',])

    useEffect(() =>{
        getData()
    }, [])

    const getData = () => {
        api.get('/api/polls/').then((res) => res.data).then((data) => setPolls(data)).catch((err) => window.location.href = '/login')
        api.get('/api/choices/').then((res) => res.data).then((data) => setChoices(data)).catch((err) => console.log(err))
        api.get('/api/votes/').then((res) => res.data).then((data) => setVotes(data)).catch((err) => console.log(err))
        api.get('/api/user/profile/').then((res) => res.data).then((data) => setUser(data)).catch((err) => console.log(err))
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
    const createPoll = async (e) => {
        e.preventDefault()
        try{
            const resPoll = await api.post('api/polls/', {title, question})
            if (resPoll.status === 201){
                console.log('New poll was created')
                const index = resPoll.data.id
                const requests = choiceTexts.map((choiceText) => 
                    api.post(`api/choices/`, {poll: index, text: choiceText}).then((resChoice) => {
                        if (resChoice.status === 201){
                            console.log('New choice was created')
                        }
                        else{
                            console.log('Failed to create a new choice')
                        }
                    }).catch((errChoice) => alert(errChoice))
                )
                await Promise.all(requests)
                setChoiceTexts(['',])
                setQuestion('')
                setTitle('')
                document.querySelectorAll('.choicesInput')[0].value=''
                getData()
            }
            else{
                alert('Failed to create a new poll')
            }
            console.log(resPoll.data.id)
            
        } catch(err){
            alert(err)
        }
    }

    const newChoice = (e) =>{
        const contain = document.querySelectorAll('.choicesInput')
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
        console.log(choiceTexts)
    }

    function AddChoice(){
        const tmpArr = choiceTexts
        tmpArr.push('')
        setChoiceTexts(tmpArr)
        console.log(choiceTexts)
        getData()
    }
    function deleteChoice(e){
        const contain = document.querySelectorAll('.choicesInput')
        let index = 0
        for (let i=0; i<contain.length; i++){
            if (contain[i]==e.target.previousElementSibling){
                index = i
                break
            }
        }
        const tmpArr = choiceTexts
        tmpArr.splice(index, 1)
        for (let i=0; i<contain.length; i++){
            contain[i].value = choiceTexts[i] 
        }
            
        setChoiceTexts(tmpArr)
        console.log(choiceTexts)
        getData() 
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
                <div>
                {choiceTexts.map((choiceText) => 
                    <>
                        <textarea required onChange={newChoice} class="choicesInput" />
                        <button type='button' onClick={deleteChoice}>Убрать вариант</button>
                    </>
                )}
                </div>
                <button type="button" onClick={AddChoice}>Добавить вариант</button>
                <button type='submit' >Отправить </button>
            </form>
            <div>
                <h2>Polls</h2>
                {polls.map((poll) => 
                    <Poll poll={poll} onDelete={deletePoll} key={poll.id} choices={choices.filter(choice => choice.poll==poll.id)} votes={votes.filter(vote => vote.poll==poll.id)} user = {user} getData={getData}/>
                )}
            </div>
        </>
    )
}