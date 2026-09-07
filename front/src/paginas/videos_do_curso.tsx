import { useEffect, useState, useRef } from "react"
import Alerta from "./alerta"

interface Props{
    backend: string
    main: () => void
}

export default function VideosDoCurso(props: Props)
{
    const backend = props.backend

    const banner: string | null = localStorage.getItem("banner")

    // Aqui vai ficar os links dos vídeos que vai vim do back
    interface Video {
        url: string,
        titulo: string
    }

    const [ videos, setVideos ] = useState<Video[]>([])

    const videoRef = useRef(false)

    const [ textoAlerta, setTextoAlerta ] = useState<string>("")
    const [ abrirAlerta, setAbrirAlerta ] = useState<boolean>(false)

    function abrirFecharAlerta()
    {
        if (abrirAlerta) {
            setAbrirAlerta(false)

        } else {
            setAbrirAlerta(true)
        }
    }

    let flagMain = true

    useEffect(() => {
        async function fetchVideos() {
            if ( flagMain ) {
                props.main()

                flagMain = false
            }

            if (videoRef.current == false) {
                videoRef.current = true

                const nomeCurso = localStorage.getItem("curso") || ""

                const jwt = await cookieStore.get("jwt")

                await fetch(`${backend}/aulas/aula_video?nomecurso=${nomeCurso}&adminmodo=falso`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${jwt?.value}`
                    },
                    credentials: "include"

                }).then(res => res.json()).then(async res => {
                    if (res.error != undefined) {
                        setTextoAlerta(res.error)
                        abrirFecharAlerta()

                    } else {
                        setVideos(res.videos)
                    }
                })

                // Salvar o curso no historico

                const csrftoken = await cookieStore.get("csrftoken")

                await fetch(`${backend}/cursos/salvar_cursos_historico/`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${jwt?.value}`,
                        "X-CSRFToken": csrftoken?.value || ""
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        curso: nomeCurso
                    })
                }).then(res => res.json()).then(res => {
                    if (res.valor != true) {
                        setTextoAlerta(res.error)
                        abrirFecharAlerta()
                    }
                })
            }
        }

        fetchVideos()
    }, [])

    return (
        <div className="h-[91%] w-full flex overflow-auto flex-col lg:flex-row">

            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }

            <div className="h-36 lg:block flex justify-center lg:h-full w-full lg:w-[40%] overflow-hidden">
                <img className="w-[50%] lg:w-[95%] ml-0 lg:ml-[5%] mt-2 lg:mt-8" src={banner || ""} alt="Baner do curso de JavaScript" />
            </div>

            <div className="h-full w-full lg:w-[60%]">
                {videos.map((video, index) => (
                    <div key={index} className="flex flex-col lg:flex-row items-center mt-4 lg:mt-[7%]">
                        <video className="ml-0 lg:ml-[5%] w-[80%] lg:w-[40%]" src={video.url} controls></video>

                        <p className="mt-4 lg:mt-0 text-center text-white text-3xl w-full">{video.titulo}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}