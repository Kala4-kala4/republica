import { all } from "axios";
import React, { useEffect, useState } from "react";

export function Poll({poll, onDelete, choices}){

    useEffect(()=>{
        console.log(choices)
    }, [])

    const vote = async (e) => {
        // e.preventDefault()
        // try{
        //     const res = await api.post('api/choices/vote', {})
        //     if (res.status === 201){
        //         console.log('Vote is success')
        //     }
        //     else{
        //         alert('Failed to vote')
        //     }
        //     console.log(res.data.id)
            
        // } catch(err){
        //     alert(err)
        // }
    }

    return (
        <form onSubmit={vote}>
            <p>{poll.title}</p>
            <p>{poll.question}</p>
            {choices.map((choice)=>
            <>
                <input type='radio' name={poll.id} id={choice.id} value={choice.text} />
                <label for={choice.id}>{choice.text}</label>
                <label> {choice.votes}</label>
                <br/>
            </>
            )}
            <button type='submit'>Проголосовать</button>
            <button onClick={() => onDelete(poll.id)}>Delete</button>
        </form>
    )
}