import { useEffect, useState } from 'react'
import api from '../api'
import '../static/css/poll.css'

export function Poll({poll, onDelete, choices, votes, user, getData}){

    const [selectedChoice, setSelectedChoice] = useState(null)

    useEffect(() =>{
        if (!user || !votes.length) return
        const myVote = votes.find(vote => vote.poll == poll.id && vote.user == user.id)
        if (myVote){
            setSelectedChoice(myVote.choice)
        }
    }, [votes, user, poll.id])

    const vote = async (e) => {
        e.preventDefault()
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
            setSelectedChoice(e.target.id)
            getData()

        } catch (err){console.log(err)}
    }

    return (
        <form onSubmit={vote} class='PollContainer'>
            <p class='btn_text'>{poll.title}</p>
            <p class='text'>{poll.question}</p>
            {choices.map((choice)=>
            <div class='ChoicePollContainer'>
                <div>
                    <input type='radio' class='radio' checked={selectedChoice == choice.id} name={poll.id} id={choice.id} value={choice.text} onChange={vote}/>
                    <label class='textMini' for={choice.id}>{choice.text}</label>
                </div>
                <label class='textMini'> {votes.filter(vote => vote.choice==choice.id).length} голосов</label>
            </div>
            )}
            {user ? user.id == poll.author ? <button onClick={() => onDelete(poll.id)} class='btn_green poll'>Удалить</button>: '': "Загрузка..."}
        </form>
    )
}