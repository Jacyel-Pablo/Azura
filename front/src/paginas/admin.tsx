import { useState, useEffect } from "react";
import CourseCard from "../components/CourseCard";
import AulaCard from "../components/AulaCard";
import Alerta from "./alerta";
import AdicionarCurso from "./adicionar_curso";
import AdicionarAula from "./adicionar_aula";

interface Aula{
    id: number,
    url: string,
    titulo: string,
}

interface Courses{
    nome: string,
    banner: string,
}

interface Props{
    backend: string,
    abrirFecharAlerta: () => void,
    adicionarTextoAlerta: (texto: string, voltarPagInit: boolean) => void
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void
    setMostrarConfirmacao: () => void
}

export default function App(props: Props) {
    const backend = props.backend

    const [ courses, setCourses ] = useState<Courses[]>()

    function adicionarNovoCursos(nome: string, banner: string)
    {
        setCourses([
            ...courses || [],
            {
                nome: nome,
                banner: banner
            }
        ])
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

    const [ isAdmin, setIsAdmin ] = useState<boolean>(false)

    let flagMain = true

    function pegarCursos() {
        fetch(`${backend}/cursos/lista_cursos/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',

        }).then(res => res.json()).then(res => {      
            if (res.error) {
                setTextoAlerta(res.error)
                abrirFecharAlerta()

            } else {
                setCourses(res)
            }   
        })
    }

    useEffect(() => {
        if ( flagMain ) {
            flagMain = false

            pegarCursos()
            verificarAdm()
        
        }

        async function verificarAdm()
        {
            const jwt_token = await cookieStore.get("jwt")
            const csrftoken = await cookieStore.get("csrftoken")

            fetch(`${backend}/usuarios/verificar_admin/`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${jwt_token?.value || ""}`,
                    "X-CSRFToken": csrftoken?.value || "",
                    'Content-Type': 'application/json'
                },
                credentials: "include"

            }).then(res => res.json()).then(res => {
                if (res.admin != null) {
                    if (res.admin === false) {
                        props.adicionarTextoAlerta("Acesso não autorizado detectado", true)
                        props.abrirFecharAlerta()

                    } else {
                        setIsAdmin(res.admin)
                    }

                } else {
                    props.adicionarTextoAlerta(res.error, true)
                    props.abrirFecharAlerta()               
                }
            })

        }
    }, [])

    // Mudar a pagina flagModoCurso quando está em true e porque está na pag de curso
    // se for false e a pag de aulas
    const [ flagModoCurso, setFlagModoCurso ] = useState<boolean>(true)

    // Pegar o nome do curso para verificar as aulas dele
    const [ nomeCurso, setNomeCurso ] = useState<string>("")

    function flagCurso(NomeCurso: string)
    {
        if (flagModoCurso) {
            setFlagModoCurso(false)
            setNomeCurso(NomeCurso)

        } else {
            setFlagModoCurso(true)

        }
    }

    const [ pegarAulas, setPegarAulas ] = useState<Aula[]>()

    async function pegarAulasFunc() {
        const jwt_token = await cookieStore.get("jwt")

        if (flagModoCurso === false) {
            fetch(`${backend}/aulas/aula_video/?nomecurso=${nomeCurso}`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${jwt_token?.value || ""}`,
                    'Content-Type': 'application/json'
                },
                credentials: "include"

            }).then(res => res.json()).then(res => {
                if (res.error) {
                    alert(res.error)

                } else {
                    setPegarAulas(res.videos)
                }
            })
        }
    }

    useEffect(() => {
        pegarAulasFunc()

    }, [flagModoCurso])

    const [ adicionarCurso, setAdicionarCurso ] = useState<string>("nao")

    useEffect(() => {
        if (adicionarCurso === "adicionarCurso") {
            pegarCursos()

        }
    }, [adicionarCurso])

    function adicionarCursoFechar() {
        setAdicionarCurso("nao")
    }

    return (
        <div>
            {isAdmin ?
                <div className="h-[91%] lg:h-full overflow-y-auto bg-white font-mono text-black">
                    {adicionarCurso === "nao" ? 
                        <div>
                            {abrirAlerta ?
                                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
                            :
                                <></>
                            }

                            {/* Header */}
                            <header className="h-auto lg:h-[16dvh] border-b-[6px] sm:border-b-[8px] lg:border-b-[10px] border-black px-4 sm:px-6 md:px-10 lg:py-5 flex items-center justify-end">
                            
                            {flagModoCurso ?
                                <button
                                    className="
                                    rounded-2xl sm:rounded-[25px] lg:rounded-[30px]
                                    border-[3px] sm:border-[4px] border-black
                                    bg-green-500
                                    text-white
                                    px-4 sm:px-6 lg:px-7
                                    py-3 sm:py-4
                                    text-base sm:text-xl md:text-2xl lg:text-[30px]
                                    mb-3 lg:mb-0
                                    leading-none
                                    hover:bg-green-600
                                    active:scale-90
                                    transition
                                    "
                                    onClick={() => {setAdicionarCurso("adicionarCurso"); setCourses([])}}
                                >
                                    Criar novo curso
                                </button>
                            :
                                <button
                                    className="
                                    rounded-2xl sm:rounded-[25px] lg:rounded-[30px]
                                    border-[3px] sm:border-[4px] border-black
                                    bg-green-500
                                    text-white
                                    px-4 sm:px-6 lg:px-7
                                    py-3 sm:py-4
                                    text-base sm:text-xl md:text-2xl lg:text-[30px]
                                    mb-3 lg:mb-0
                                    leading-none
                                    hover:bg-green-600
                                    active:scale-90
                                    transition
                                    "
                                    onClick={() => {setAdicionarCurso("adicionarAula"); setPegarAulas([])}}
                                >
                                    Criar nova aula
                                </button>
                            }
                            </header>

                            {/* Conteúdo */}
                            <main className="w-full px-3 mb-40">
                                <div className="w-full max-w-[1120px] mx-auto space-y-5 sm:space-y-7">
                                    {flagModoCurso ? 
                                        <div className="mt-5 lg:mt-8"></div>
                                    :
                                        <div>
                                            {pegarAulas?.map(( aula, index ) => (
                                                <AulaCard key={index} id={aula.id} link_video={aula.url} nome_video={aula.titulo} backend={backend} definirConfigTelaApagar={props.definirConfigTelaApagar} setMostrarConfirmacao={props.setMostrarConfirmacao} />
                                            ))}

                                            <input onClick={() => flagCurso("")} className="h-14 lg:h-24 w-28 lg:w-60 text-2xl lg:text-4xl mt-5 lg:mt-8 border-2 rounded-2xl sm:rounded-[26px] lg:rounded-[32px] border-[3px] sm:border-[4px] lg:border-[5px]" type="button" value="Voltar" />
                                        </div>
                                    }
                                    
                                    {flagModoCurso ? 
                                        <div>
                                            {courses?.map(( course, index ) => (
                                                <CourseCard key={index} nome={course.nome} banner={course.banner} backend={backend} flagCurso={flagCurso} definirConfigTelaApagar={props.definirConfigTelaApagar} setMostrarConfirmacao={props.setMostrarConfirmacao} />
                                            ))}
                                        </div>
                                    :
                                        <></>
                                    }
                                </div>
                            </main>       
                        </div>   
                    :
                        <></>
                    }

                    {adicionarCurso === "adicionarCurso" ?
                        <div className="h-dvh">
                            <AdicionarCurso adicionarNovoCursos={adicionarNovoCursos} pegarCursos={() => pegarCursos()} adicionarCursoFechar={() => adicionarCursoFechar()} backend={backend}></AdicionarCurso>
                        </div>
                    :
                        <></>    
                    }

                    {adicionarCurso === "adicionarAula" ?
                        <div className="h-dvh">
                            <AdicionarAula nomeCurso={nomeCurso} pegarAulasFunc={() => pegarAulasFunc()} adicionarCursoFechar={() => adicionarCursoFechar()} backend={backend}></AdicionarAula>
                        </div>
                    :
                        <></>    
                    }
                </div>
            :
                <h1>Carregando...</h1>
            }
        </div>
    );
}