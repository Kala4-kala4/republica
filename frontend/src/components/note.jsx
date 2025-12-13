import React from "react";

export function Note({note, onDelete}){

    const formattedDate = new Date(note.created_at).toLocaleDateString('en-US')

    return (
        <div>
            <p>{note.title}</p>
            <p>{note.content}</p>
            <p>{}</p>
            <button onClick={() => onDelete(note.id)}>Delete</button>
        </div>
    )
}