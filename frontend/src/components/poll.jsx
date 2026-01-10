import { useEffect, useState } from 'react'
import api from '../api'
import '../static/css/poll.css'

export function Poll({poll, onDelete, choices, votes, user, getData}){

    const [flag, setFlag] = useState(1)
    useEffect(()=>{
        if (flag<3){
            checkRadio()
            setFlag(flag+1)
        }
    }, [getData])

    function checkRadio(){
        if(user){
            const vote = votes.filter(vote => vote.poll == poll.id && vote.user==user.id)
            console.log(vote)
        }
    }

    const vote = async (e) => {
        e.preventDefault()
        const oldVotes = votes.filter(vote => vote.user==user.id)
        const requests = oldVotes.map((oldVote) => 
            api.delete(`/api/votes/delete/${oldVote.id}`).then((res) =>{
            if (res.status === 204) console.log('Vote was deleted') 
            else console.log('Failed to delete vote')
        }).catch((error) => console.log(error))
        )
        await Promise.all(requests)
        try{
            const res = await api.post('api/votes/', {poll: e.target.name, choice: e.target.id})
            if (res.status === 201){
                console.log('Vote is success')
                e.target.checked = 1
                getData()
            }
            else{
                console.log('Failed to vote')
            }
            console.log(res.data.id)
            
        } catch(err){
            console.log(err)
        }
    }

    return (
        <form onSubmit={vote} class='PollContainer'>
            <p class='btn_text'>{poll.title}</p>
            <p class='text'>{poll.question}</p>
            {choices.map((choice)=>
            <div class='ChoicePollContainer'>
                <div>
                    {user ? votes.find(vote => vote.poll == poll.id && vote.user==user.id) ? votes.find(vote => vote.poll == poll.id && vote.user==user.id).choice==choice.id ? <input type='radio' checked class='radio' name={poll.id} id={choice.id} value={choice.text} onChange={vote}/> : <input type='radio' class='radio' name={poll.id} id={choice.id} value={choice.text} onChange={vote}/> : <input type='radio' class='radio' name={poll.id} id={choice.id} value={choice.text} onChange={vote}/> : <input type='radio' class='radio' name={poll.id} id={choice.id} value={choice.text} onChange={vote}/>}
                    <label class='textMini' for={choice.id}>{choice.text}</label>
                </div>
                <label class='textMini'> {votes.filter(vote => vote.choice==choice.id).length} голосов</label>
            </div>
            )}
            {user ? user.id == poll.author ? <button onClick={() => onDelete(poll.id)} class='btn_green poll'>Удалить</button>: '': "Загрузка..."}
        </form>
    )
}