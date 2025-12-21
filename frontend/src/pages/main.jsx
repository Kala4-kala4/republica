import { useState, useEffect } from "react"
import api from '../api'
import {Note} from '../components/note'
import { Header } from "../components/header"
import '../static/css/style.css'


export function MainPage(){

    const [notes, setNotes] = useState([])
    const [content, setContent] = useState('')
    const [title, setTitle] = useState('')

    useEffect(() =>{
        getNotes()
    })

    const getNotes = () => {
        api.get('/api/notes/').then((res) => res.data).then((data) => setNotes(data)).catch((err) => console.log(err))



    }
    const deleteNote = (id) => {
        api.delete(`/api/notes/delete/${id}`).then((res) =>{
            if (res.status === 204){
                alert('Note was deleted')
            }
            else{
                alert('Failed to delete note')
            }
        }).catch((error) => alert(error))
        getNotes()
    }
    const createNote = (e) => {
        e.preventDefault()
        api.post('api/notes/', {content, title}).then((res) => {
            if (res.status === 201){
                alert('New note was created')
            }
            else{
                alert('Failed to create a new note')
            }
        }).catch((err) => alert(err))
        getNotes()
    }

    return(
        <>
            <Header />
            <h2 >Это главная страница</h2>
            <a href="/login" >Для доступа к функционалу сайта нужно авторизоваться!</a>
            <div>
                <h2>Notes</h2>
                {notes.map((note) => <Note note={note} onDelete={deleteNote} key={note.id} />)}
            </div>
            <form onSubmit={createNote}>
                <label htmlFor='title'>Title:</label>
                <br />
                <input type='text' id='title' name='title' required onChange={(e) => setTitle(e.target.value)} value={title} />
                <br />
                <label htmlFor='content'>Content:</label>
                <br />
                <textarea id='content' name='content' required onChange={(e) => setContent(e.target.value)} value={content} />
                <br />
                <button type='submit' >Отправить </button>
            </form>
        </>
    )
}