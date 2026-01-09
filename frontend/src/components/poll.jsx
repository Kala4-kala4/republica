import { all } from "axios";
import React, { useEffect, useState } from "react";
import api from '../api'

export function Poll({poll, onDelete, choices, votes, user, getData}){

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
        <form onSubmit={vote}>
            <p>{poll.title}</p>
            <p>{poll.question}</p>
            {choices.map((choice)=>
            <>
                <input type='radio' name={poll.id} id={choice.id} value={choice.text} onChange={vote}/>
                <label for={choice.id}>{choice.text}</label>
                <label> {votes.filter(vote => vote.choice==choice.id).length}</label>
                <br/>
            </>
            )}
            <button onClick={() => onDelete(poll.id)}>Delete</button>
        </form>
    )
}