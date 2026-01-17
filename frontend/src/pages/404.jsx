import { Header } from "../components/header"
export function ErrorPage(){
    return(
        <>
            <Header />
            <div class='container-error'>
                <img src="/error404.jpg" className="contain-img-error" />
                <h2 className="h1Style error">Страница не найдена</h2>
                <a href="/"  className="btn_text Green back-error">Вернуться на главную</a>
            </div>
        </>
    )
}