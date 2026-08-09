import { useState } from "react"
import Alerta from "../paginas/alerta"

interface Curso{
    banner: string,
    nome: string
}

interface Props{
    backend: string,
    curso: Curso
    videosCurso: () => void
    setMostrarConfirmacao: () => void
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void
}

export default function CardsDosCursos(props: Props) {
    const backend = props.backend

    function guardarDadosCurso()
    {
        localStorage.setItem("banner", props.curso.banner)
        localStorage.setItem("curso", props.curso.nome)
    }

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

    function excluirCursoHistorico(elemento: any)
    {
        async function apagarCurso()
        {
            const jwt = await cookieStore.get("jwt")
            const csrftoken =  await cookieStore.get("csrftoken")
    
            await fetch(`${backend}/cursos/apagar_curso/`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${jwt?.value || ""}`,
                    "X-CSRFToken": csrftoken?.value || ""
                },
                credentials: "include",
                body: JSON.stringify({
                    nomeCurso: props.curso.nome
                })
    
            }).then(res => res.json()).then(res => {
                if (res.valor === true) {

                    // Remove div principal
                    elemento.target.parentElement.className = "h-0 w-0 mb-0"

                    // Remove o texto do nome do curso
                    elemento.target.parentNode.children[1].children[0].className = "text-[0px] ml-0"

                    // Remove o X de apagar o curso do historico
                    elemento.target.className = "mt-0 ml-0 border-0 text-[0px]"
                    
                } else {
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                }
            })
        }

        props.definirConfigTelaApagar("Tem certeza que deseja remover esse curso do historico?", "Essa ação é irreversível e resultará na perda de todos os seus dados relacionados ao curso", apagarCurso)

        props.setMostrarConfirmacao()
    }

    return (
        <div id="principal" onClick={() => { guardarDadosCurso(); props.videosCurso()}} className="h-32 lg:h-64 mb-9 border-2 flex rounded-3xl">
            
            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }
            
            <div className="h-full w-[50%] lg:w-[30%] flex items-center justify-center">
                <img className="h-[80%] ml-4" src={props.curso.banner} alt="Banner do curso de JavaScript"/>
            </div>

            <div className="h-full w-[60%] flex items-center">
                <p className="text-2xl lg:text-6xl text-white ml-10 break-normal">{props.curso.nome}</p>
            </div>

            <input onClick={e => { e.stopPropagation(); excluirCursoHistorico(e)}} className="h-10 w-20 mt-3 ml-5 border-2 border-black rounded-4xl text-3xl text-white bg-red-600 hover:bg-red-800" type="button" value="X" />
        </div>
    )
}