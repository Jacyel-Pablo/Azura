import { useState, useEffect } from "react"
import IconePerfilUsuario from "../components/icone_perfil_usuario"
import ListaCursos from "./lista_cursos"
import Historico from "./historico"
import Conta from "./conta"
import VideosDoCurso from "./videos_do_curso"
import PlanoBox from "../components/plano_box"
import Alerta from "./alerta"
import Admin from "./admin"

interface Props{
    backend: string,
    main: () => void
}

export default function Dashboard(props: Props)
{
    const backend = props.backend

    const [ pagina, setPagina ] = useState("inicio")

    const [ mostrarConfirmacao, setMostrarConfirmacao ] = useState(false)

    function confirmarApagarConta()
    {
        switch(mostrarConfirmacao)
        {
            case false:   
                setMostrarConfirmacao(true)
                break

            case true:
                setMostrarConfirmacao(false)
                break
        }
    }

    function videosCurso()
    {
        setPagina("videosDoCurso")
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

    const [ voltarPag, setVoltarPag ] = useState<boolean>(false)

    function adicionarTextoAlerta(texto: string, voltarPagInit: boolean)
    {
        setVoltarPag(voltarPagInit)
        setTextoAlerta(texto)
    }

    const [  menuInformacoes, setMenuInformacoes ] = useState(true)

    function abreFecharMenuInformacoes()
    {
        if (window.innerWidth <= 1024) {
            if (menuInformacoes) {
                setMenuInformacoes(false)

            } else {
                setMenuInformacoes(true)
            }
        }
    }

    // Tipagem das mensagens, useState com as mensagens e a função, e a função que configurar o useState
    interface ConfigTelaApagar{
        texto1: string,
        texto2: string,
        apagarAlgo: () => void
    }

    const [ configTelaApagar, setConfigTelaApagar ] = useState<ConfigTelaApagar>({
        texto1: "",
        texto2: "",
        apagarAlgo: () => {}
    })

    function definirConfigTelaApagar(texto1: string, texto2: string, apagarAlgo: () => void) {
        setConfigTelaApagar({
            texto1: texto1,
            texto2: texto2,
            "apagarAlgo": apagarAlgo
        })
    }

    const [ alterarPlano, setAlterarPlano ] = useState<boolean>(false)

    // Abrir a aba de planos

    function abrirAbaPlano()
    {
        if (alterarPlano === true) {
            setAlterarPlano(false)

        } else {
            setAlterarPlano(true)

        }
    }

    const [ cookie, setCookie ] = useState<string>()

    // Pegar o Plano atual se for para atualizar o plano
    const [ planoAtual, setPlanoAtual ] = useState<string>()

    const [ isAdmin, setIsAdmin ] = useState<boolean>(false)
    const [ frontAdmin, setFrontAdmin ] = useState<boolean>(false)

    let flagMain = true
    
    useEffect(() => {
        if ( flagMain ) {
            flagMain = false

            pegarCsrfToken()
            planoUsuario()
            verificarAdm()
        }

        async function pegarCsrfToken() {
            const csrftoken1 = await cookieStore.get("csrftoken")

            setCookie(csrftoken1?.value)
        }

        async function planoUsuario()
        {
            const jwt = await cookieStore.get("jwt")

            await fetch(`${backend}/usuarios/plano_usuario`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${jwt?.value}`,
                    'Content-Type': 'application/json'
                },
                credentials: "include"

            }).then(res => res.json()).then(res => {
                if (res.valor) {
                    setPlanoAtual(res.valor)                    

                } else {
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                }
            })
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
                    if (res.admin === true) {
                        setIsAdmin(res.admin)

                    }

                } else {
                    adicionarTextoAlerta(res.error, true)
                    abrirFecharAlerta()               
                }
            })

        }
    }, [])

    return (
        <div className={`relative h-[100dvh] w-full ${frontAdmin ? "bg-white" : "bg-linear-to-r/srgb from-indigo-500 to-teal-400"} flex`}>
            
            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={voltarPag}/>
            :
                <></>
            }

            {/* Abrir a parte de planos na aba conta */}
            {alterarPlano ? 
                <div className="bg-linear-to-r/srgb from-indigo-500 to-teal-400 fixed z-30">
                    <div className="h-10 w-screen flex justify-end">
                        <input onClick={() => abrirAbaPlano()} className="h-10 w-20 mt-1.5 mr-5 xl:mt-4 lg:mr-16 border-2 border-black rounded-4xl text-3xl text-white bg-red-600 active:hover:bg-red-800 hover:bg-red-800" type="button" value="X" />

                    </div>

                    <p className="text-3xl text-white text-center">Plano Atual: {planoAtual}</p>
                    
                    <div className="h-screen w-screen flex flex-col lg:flex-row lg:items-center lg:justify-center overflow-y-auto lg:overflow-y-hidden">
                        {planoAtual === "Junior" ?
                            <></>
                        :
                            <PlanoBox abaCartao={() => ("")} backend={backend} plano="1" email="" senha="" confirmarSenha={""} csrftoken={cookie || ""} alterarPlano={true}/>
                        }
                        {planoAtual === "Pleno" ?
                            <></>
                        :
                            <PlanoBox abaCartao={() => ("")} backend={backend} plano="2" email="" senha="" confirmarSenha={""} csrftoken={cookie || ""} alterarPlano={true}/>
                        }
                        {planoAtual === "Senior" ?
                            <></>
                        :
                            <PlanoBox abaCartao={() => ("")} backend={backend} plano="3" email="" senha="" confirmarSenha={""} csrftoken={cookie || ""} alterarPlano={true}/>
                        }
                        <div className="mb-28">

                        </div>
                    </div>
                </div>
            :
                <></>
            }

            {/* Janela de confirma apagar a conta */}
            {mostrarConfirmacao ? 
                <div className="h-[100dvh] w-[100dvw] bg-gray-500/80 fixed z-50">
                    <div className="h-full w-full flex items-center justify-center">
                        <div className="h-[70%] w-full lg:w-[50%] bg-white rounded-3xl border-4">

                            {/* Texto explicando que a ação é irreversível */}
                            <div className="h-[80%] flex flex-col justify-center border-b-4">
                                <p className="text-2xl lg:text-4xl xl:text-6xl font-bold text-center px-12 mb-12">{configTelaApagar.texto1}</p>
                                <p className="text-2xl lg:text-2xl xl:text-4xl text-center px-12">{configTelaApagar.texto2}</p>
                            </div>

                            {/* Botões de cancelar ou ter a confirmação */}
                            <div className="h-[20%] flex items-center justify-end">
                                <input onClick={() => confirmarApagarConta()} className="h-14 lg:h-14 xl:h-20 w-[30%] lg:w-[22%] xl:w-[20%] bg-gray-300 hover:bg-gray-400 border-2 border-black rounded-2xl lg:text-2xl xl:text-4xl" type="button" value="Cancelar" />
                                <input onClick={() => {configTelaApagar?.apagarAlgo(); confirmarApagarConta()}} className="h-14 lg:h-14 xl:h-20 w-[30%] lg:w-[25%] xl:w-[22%] bg-red-500 hover:bg-red-600 border-2 border-black rounded-2xl lg:text-2xl xl:text-4xl ml-5 mr-5" type="button" value="Excluir" />
                            </div>
                        </div>
                    </div>
                </div>
            :
                <></>
            }

            <div className={`h-[100dvh] w-full fixed inset-y-0 left-0 z-20 lg:w-[28%] transition-all duration-500 ${menuInformacoes ? 'ml-[-100%]' : 'ml-[0%]'} lg:ml-0 items-center absolute lg:static flex flex-col ${frontAdmin ? "bg-gray-300": "bg-black lg:bg-black/55"} overflow-y-auto`}>
                <div className="h-[10%] lg:h-0 w-full lg:w-0 flex justify-end">
                    <input onClick={() => abreFecharMenuInformacoes()} className="text-6xl mt-2 text-white text-end px-7 rotate-180" type="button" value="⮕" />
                </div>
                
                {/* Icone de perfil do usuário */}
                <IconePerfilUsuario/>

                {/* Configurações */}
                <input onClick={() => {setPagina("inicio"); abreFecharMenuInformacoes(); setFrontAdmin(false)}} className={`mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 ${frontAdmin ? "text-black" : "text-white"} hover:scale-110 active:scale-110 hover:bg-black/35`} type="button" value="Inicio" />
                <input onClick={() => {setPagina("historico"); abreFecharMenuInformacoes(); setFrontAdmin(false)}} className={`mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 ${frontAdmin ? "text-black" : "text-white"} hover:scale-110 active:scale-110 hover:bg-black/35`} type="button" value="Historico" />
                <input onClick={() => {setPagina("conta"); abreFecharMenuInformacoes(); setFrontAdmin(false)}} className={`mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 ${frontAdmin ? "text-black" : "text-white"} hover:scale-110 active:scale-110 hover:bg-black/35`} type="button" value="Conta" />

                {isAdmin ? 
                    <input onClick={() => {setPagina("admin"); abreFecharMenuInformacoes(); setFrontAdmin(true)}} className={`mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 ${frontAdmin ? "text-black" : "text-white"} hover:scale-110 active:scale-110 hover:bg-black/35`} type="button" value="Admin" />
                :
                    <></>
                }
            </div>

            <div className="h-full w-full lg:w-[72%] overflow-y-auto overflow-x-hidden">
                {/* Menu hamburguer para mobile */}
                <div onClick={() => abreFecharMenuInformacoes()} className="h-[9%] lg:h-0 w-full overflow-hidden">
                    <div className="h-12 w-12 ml-5">
                        <div className="h-[33.3%] w-full border-b-2"></div>
                        <div className="h-[33.3%] w-full border-b-2"></div>
                        <div className="h-[33.3%] w-full border-b-2"></div>
                    </div>
                </div>

                {pagina === "inicio" && <ListaCursos backend={backend} main={() => props.main()} videosCurso={() => videosCurso()} />}
                {pagina === "historico" && <Historico backend={props.backend} main={() => props.main()} videosCurso={() => videosCurso()} setMostrarConfirmacao={() => confirmarApagarConta()} definirConfigTelaApagar={definirConfigTelaApagar}/>}
                {pagina === "conta" && <Conta backend={backend} main={() => props.main()} setMostrarConfirmacao={() => confirmarApagarConta()} definirConfigTelaApagar={definirConfigTelaApagar} abrirAbaPlano={() => abrirAbaPlano()}/>}
                {pagina === "videosDoCurso" && <VideosDoCurso backend={backend} main={() => props.main()}/>}
                {pagina === "admin" && <Admin backend={backend} abrirFecharAlerta={() => abrirFecharAlerta()} adicionarTextoAlerta={adicionarTextoAlerta} setMostrarConfirmacao={() => confirmarApagarConta()} definirConfigTelaApagar={definirConfigTelaApagar} />}
            </div>
        </div>
    )
}