import { all } from "axios";
import React, { useEffect, useState } from "react";

export function Poll({poll, onDelete, choices}){

    useEffect(()=>{
        console.log(choices)
    }, [])

    return (
        <div>
            <p>{poll.title}</p>
            <p>{poll.question}</p>
            {choices.map((choice)=>
            <>
                <input type='radio' id={choice.id} value={choice.text}/>
                <label for={choice.id}>{choice.text}</label>
                <br/>
            </>
            )}
            <button onClick={() => onDelete(poll.id)}>Delete</button>
        </div>
    )
}