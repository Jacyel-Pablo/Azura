import { useState, useEffect } from "react"
import { useSearchParams } from 'react-router-dom';
import Alerta from "./alerta";

interface Props{
    backend: string
}

export default function AtivarUsuario(props: Props)
{
    const backend: string = props.backend

    const [ texto, setTexto ] = useState<string>("Processando dados para ativar a conta")

    const [searchParams] = useSearchParams();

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

    let flagMain: Boolean = true

    useEffect(() => {
        if (flagMain) {
            // Pega o valor de ?id=...
            const id = searchParams.get('id');

            ativarContaUsuario(id || "")

            flagMain = false
        }
        
        async function ativarContaUsuario(idUsuario: string)
        {
            await fetch(`${backend}/usuarios/ativar_usuario/`, {
                method: "PATCH",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    idusuario: idUsuario
                })

            }).then(res => res.json()).then(res => {
                if (res.valor) {
                    setTexto(res.valor)

                } else {
                    setTexto(res.error)
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                }
            })
        }

    }, [])

    return (
        <div className="h-[100dvh] w-[100dvw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex flex-col items-center justify-center">
 
            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }
 
            <p className="text-5xl text-justify text-white ml-4 mr-4">{texto}</p>

            <input onClick={() => location.href = "/"} className="h-16 w-[60%] lg:w-[15%] bg-blue-300 active:bg-blue-400 hover:bg-blue-400 border-2 border-white rounded-2xl mt-14 text-3xl" type="button" value="Voltar ao inicio" />
        </div>
    )
}