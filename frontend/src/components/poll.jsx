import React from "react";

export function Poll({poll, onDelete}){

    const formattedDate = new Date(poll.created_at).toLocaleDateString('en-US')

    return (
        <div>
            <p>{poll.title}</p>
            <p>{poll.question}</p>
            <p>{}</p>
            <button onClick={() => onDelete(poll.id)}>Delete</button>
        </div>
    )
}