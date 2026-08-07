import { useState } from "react"
import IconePerfilUsuario from "../components/icone_perfil_usuario"
import ListaCursos from "./lista_cursos"
import Historico from "./historico"
import Conta from "./conta"
import VideosDoCurso from "./videos_do_curso"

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

    return (
        <div className="relative h-[100dvh] w-full bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex">

            {/* Janela de confirma apagar a conta */}
            {mostrarConfirmacao ? 
                <div className="h-[100dvh] w-[100dvw] bg-gray-500/80 fixed">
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

            <div className={`h-[100dvh] w-full fixed inset-y-0 left-0 z-20 lg:w-[28%] transition-transform duration-500 ${menuInformacoes ? '-translate-x-full' : 'translate-x-0'} lg:ml-0 items-center absolute lg:static flex flex-col bg-black lg:bg-black/55`}>
                <div className="h-[10%] lg:h-0 w-full lg:w-0 flex justify-end">
                    <input onClick={() => abreFecharMenuInformacoes()} className="text-7xl text-white text-end px-7" type="button" value="🡄" />
                </div>
                
                {/* Icone de perfil do usuário */}
                <IconePerfilUsuario/>

                {/* Configurações */}
                <input onClick={() => {setPagina("inicio"); abreFecharMenuInformacoes()}} className="mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Inicio" />
                <input onClick={() => {setPagina("historico"); abreFecharMenuInformacoes()}} className="mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Historico" />
                <input onClick={() => {setPagina("conta"); abreFecharMenuInformacoes()}} className="mt-10 w-full lg:w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Conta" />
            </div>

            <div className="h-full w-full lg:w-[72%]">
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
                {pagina === "conta" && <Conta backend={backend} main={() => props.main()} setMostrarConfirmacao={() => confirmarApagarConta()} definirConfigTelaApagar={definirConfigTelaApagar} />}
                {pagina === "videosDoCurso" && <VideosDoCurso backend={backend} main={() => props.main()}/>}
            </div>
        </div>
    )
}