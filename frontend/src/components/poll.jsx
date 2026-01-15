import { useEffect, useState } from 'react'
import api from '../api'
import '../static/css/poll.css'

export function Poll({poll, onDelete, choices, votes, user, getData}){

    const [selectedChoices, setSelectedChoices] = useState([])

    useEffect(() =>{
        getChoices()
    }, [votes, user, poll.id])

    function getChoices(){
        if (!user || !votes.length){
            setSelectedChoices([])
            return
        } 
        const myVote = votes.filter(vote => vote.poll == poll.id && vote.user == user.id)
        if (myVote){
            setSelectedChoices(myVote)
        }
    }

    const vote = async (e) => {
        e.preventDefault()
        if (poll.typeIsOne){
            try {
                const res = await api.post('/api/votes/', {poll: e.target.name,choice: e.target.id})
                if (res.status !== 201) {
                    console.log('Failed to vote')
                return
                }
                console.log('Vote is success')
                const newVoteId = res.data.id
                const oldVotes = votes.filter(vote => vote.user == user.id && vote.id != newVoteId)
                const requests = oldVotes.map(oldVote =>
                    api.delete(`/api/votes/delete/${oldVote.id}`)
                )
                await Promise.all(requests)
                console.log('Old votes deleted')
                getData()
                getChoices()

            } catch (err){console.log(err)}
        }
        else{
            if (e.target.checked){
                try {
                    const res = await api.post('/api/votes/', {poll: e.target.name,choice: e.target.id})
                    if (res.status !== 201) {
                        console.log('Failed to vote')
                    return
                    }
                    console.log('Vote is success')
                    getData()
                    getChoices()

                } catch (err){console.log(err)}
            }
            else{
                try {
                    const oldVote = votes.find(vote => vote.user == user.id && vote.choice == e.target.id)
                    await api.delete(`/api/votes/delete/${oldVote.id}`)
                    console.log('Vote is deleted')
                    getData()
                    getChoices()    
                    e.target.checked = false

                } catch (err){console.log(err)}
            }
        }
    }

    return (
        <form onSubmit={vote} class='PollContainer'>
            <p class='btn_text'>{poll.title}</p>
            <p class='text'>{poll.question}</p>
            {choices.map((choice)=>
            <div class='ChoicePollContainer'>
                <div>
                    {!poll.typeIsOne ? <input type='checkbox' class='radio' checked={selectedChoices.some(selectedChoice => selectedChoice.choice == choice.id)} name={poll.id} id={choice.id} value={choice.text} onChange={vote}/> : <input type='radio' class='radio' checked={selectedChoices.some( selectedChoice => selectedChoice.choice == choice.id)} name={poll.id} id={choice.id} value={choice.text} onChange={vote}/>}
                    <label class='textMini' for={choice.id}>{choice.text}</label>
                </div>
                <label class='textMini'> {votes.filter(vote => vote.choice==choice.id).length} голосов</label>
            </div>
            )}
            {user ? user.id == poll.author ? <button onClick={() => onDelete(poll.id)} class='btn_green poll'>Удалить</button>: '': "Загрузка..."}
        </form>
    )
}