import { useState, useEffect } from "react"
import CardsdosCursos from "../components/cards_dos_cursos"
import Alerta from "./alerta"

interface Props {
    backend: string
    videosCurso: () => void
    setMostrarConfirmacao: () => void
    main: () => void
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void
}

export default function Historico(props: Props)
{
    const backend = props.backend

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

    interface Cursos{
        nome: string,
        banner: string
    }

    const [ cursos, setCursos ] = useState<Cursos[]>([])

    let flagMain = true
    
    useEffect(() => {
        async function historico()
        {
            if ( flagMain ) {
                props.main()

                flagMain = false
            }

            const token_jwt = await cookieStore.get("jwt")

            fetch(`${backend}/cursos/lista_cursos_historico/`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token_jwt?.value}`
                },
                credentials: 'include',

            }).then(res => res.json()).then(res => {
                if (res["valor"] != undefined) {
                    setCursos(res["valor"])

                } else {
                    setTextoAlerta(res["error"])
                    abrirFecharAlerta()
                }
            })
        }

        historico()

    }, [])

    return (
        <div className="h-[91%] w-full overflow-y-auto overflow-x-hidden">

            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }

            <h1 className="text-7xl lg:text-8xl font-bold text-center py-12 text-white">Histórico</h1>

            <div className="w-[90%] ml-[5%]">
                {/* Cards dos cursos */}
                {cursos.map(( curso, index ) => (
                    <div key={index}>
                        <CardsdosCursos videosCurso={() => props.videosCurso()} curso={curso} backend={backend} setMostrarConfirmacao={() => props.setMostrarConfirmacao()} definirConfigTelaApagar={props.definirConfigTelaApagar}></CardsdosCursos>
                    </div>
                ))}
            </div>
        </div>
    )
}