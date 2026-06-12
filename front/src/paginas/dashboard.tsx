import { useState } from "react"
import IconePerfilUsuario from "../components/icone_perfil_usuario"
import ListaCursos from "./lista_cursos"
import Historico from "./historico"
import Conta from "./conta"
import VideosDoCurso from "./videos_do_curso"

export default function Dashboard()
{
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

    const [  menuInformacoes, setMenuInformacoes ] = useState("-100%")

    function abreFecharMenuInformacoes()
    {
        if (window.innerWidth <= 1024) {
            switch(menuInformacoes)
            {
                case "-100%":
                    setMenuInformacoes("0%")
                    break

                case "0%":
                    setMenuInformacoes("-100%")
                    break
            }
        }
    }

    return (
        <div className="h-[100vh] w-[100vw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex">

            {/* Janela de confirma apagar a conta */}
            {mostrarConfirmacao ? 
                <div className="h-[100vh] w-[100vw] bg-gray-500/80 fixed">
                    <div className="h-full w-full flex items-center justify-center">
                        <div className="h-[70%] w-full lg:w-[50%] bg-white rounded-3xl border-4">

                            {/* Texto explicando que a ação é irreversível */}
                            <div className="h-[80%] flex flex-col justify-center border-b-4">
                                <p className="text-2xl lg:text-6xl font-bold text-center px-12 mb-12">Tem certeza que deseja excluir sua conta?</p>
                                <p className="text-2xl lg:text-4xl text-center px-12">Essa ação é irreversível e resultará na perda de todos os seus dados, incluindo cursos, histórico e progresso.</p>
                            </div>

                            {/* Botões de cancelar ou ter a confirmação */}
                            <div className="h-[20%] flex items-center justify-end">
                                <input onClick={() => confirmarApagarConta()} className="h-20 w-[20%] bg-gray-300 hover:bg-gray-400 border-2 border-black rounded-2xl text-4xl" type="button" value="Cancelar" />
                                <input className="h-20 w-[25%] bg-red-500 hover:bg-red-600 border-2 border-black rounded-2xl text-4xl ml-5 mr-5" type="button" value="Excluir conta" />
                            </div>
                        </div>
                    </div>
                </div>
            :
                <></>
            }

            <div className={`h-full w-full z-20 lg:w-[28%] transition-all duration-500 ml-[${menuInformacoes}] lg:ml-0 items-center absolute lg:static flex flex-col bg-black lg:bg-black/55`}>
                <div className="h-[10%] lg:h-0 w-full lg:w-0 flex justify-end">
                    <input onClick={() => abreFecharMenuInformacoes()} className="text-7xl text-white text-end px-7" type="button" value="🡄" />
                </div>
                
                {/* Icone de perfil do usuário */}
                <IconePerfilUsuario/>

                {/* Configurações */}
                <input onClick={() => {setPagina("inicio"); abreFecharMenuInformacoes()}} className="mt-10 w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Inicio" />
                <input onClick={() => {setPagina("historico"); abreFecharMenuInformacoes()}} className="mt-10 w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Historico" />
                <input onClick={() => {setPagina("conta"); abreFecharMenuInformacoes()}} className="mt-10 w-[90%] text-5xl rounded-3xl py-2 text-white hover:bg-black/35" type="button" value="Conta" />
            </div>

            <div className="h-full w-full lg:w-[72%]">
                {/* Menu hamburguer para mobile */}
                <div onClick={() => abreFecharMenuInformacoes()} className="h-[9%] xl:h-0 w-full overflow-hidden">
                    <div className="h-12 w-12 ml-5">
                        <div className="h-[33.3%] w-full border-b-2"></div>
                        <div className="h-[33.3%] w-full border-b-2"></div>
                        <div className="h-[33.3%] w-full border-b-2"></div>
                    </div>
                </div>

                {pagina === "inicio" && <ListaCursos videosCurso={() => videosCurso()} />}
                {pagina === "historico" && <Historico/>}
                {pagina === "conta" && <Conta setMostrarConfirmacao={() => confirmarApagarConta()} />}
                {pagina === "videosDoCurso" && <VideosDoCurso/>}
            </div>
        </div>
    )
}