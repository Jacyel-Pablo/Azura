import { useState, useEffect } from "react"
import Alerta from "./alerta"

interface Props{
    setMostrarConfirmacao: () => void
    main: () => void
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void,
    backend: string
    abrirAbaPlano: () => void
}

export default function Conta(props: Props) {

    const backend = props.backend

    function excluirConta()
    {
        props.definirConfigTelaApagar("Tem certeza que deseja excluir sua conta?", "Essa ação é irreversível e resultará na perda de todos os seus dados, incluindo cursos, histórico e progresso.", apagarUsuario)

        props.setMostrarConfirmacao()
    }

    const [ alertaFunc, setAlertaFunc ] = useState<boolean>(false)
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

    async function apagarUsuario() {
        const jwt_token = await cookieStore.get("jwt")
        const csrftoken = await cookieStore.get("csrftoken")

        await fetch(`${backend}/usuarios/apagar_usuario/`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt_token?.value}`,
                'X-CSRFToken': csrftoken?.value || ""
            },
            credentials: 'include',

        }).then(res => res.json()).then(async res => {
            if (res.valor === "Usuário deletado") {
                setTextoAlerta(res.valor)
                abrirFecharAlerta()

                await cookieStore.delete("jwt")
                await cookieStore.delete("csrftoken")

                setAlertaFunc(true)

            } else {
                setTextoAlerta(res.error)
                abrirFecharAlerta()

                setAlertaFunc(false)
            }
        })
    }

    async function sairConta() {
        await cookieStore.delete("csrftoken")
        await cookieStore.delete("jwt")

        localStorage.clear()

        location.href = "/"
    }

    let flagMain = true

    const [ dataCriacaoConta, setDataCriacaoConta ] = useState<string>("")

    interface InformacoesPlano {
        plano_atual: string,
        data_proximo_pagamento: string
    }

    const [ informacoesPlano, setInformacoesPlano ] = useState<InformacoesPlano | null>(null)

    useEffect(() => {
        if ( flagMain ) {
            props.main()

            flagMain = false

            fetchData()
            fetchPlanoAtualProximoPagamento()
        }

        async function fetchData() {
            const jwt_token = await cookieStore.get("jwt")

            fetch(`${backend}/usuarios/data_criacao_conta/`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwt_token?.value}`,
                },
                credentials: 'include',
            })
            .then(res => res.json())
            .then(res => {
                if (res.data_criacao_conta) {
                    setDataCriacaoConta(res.data_criacao_conta)

                } else {
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                    setAlertaFunc(false)
                }
            })
        }

        async function fetchPlanoAtualProximoPagamento() {
            const jwt_token = await cookieStore.get("jwt")

            fetch(`${backend}/usuarios/plano_atual_proximo_pagamento/`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwt_token?.value}`,
                },
                credentials: 'include',
            })
            .then(res => res.json())
            .then(res => {
                if (res.valor) {
                    setInformacoesPlano(res.valor)
                }
                else {
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                    setAlertaFunc(false)
                }
            })
        }
    }, [])

    return (
        <div className="h-[91dvh] lg:h-dvh w-full overflow-x-hidden overflow-y-auto">
            
            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={alertaFunc}/>
            :
                <></>
            }

            <h1 className="text-6xl lg:text-8xl font-bold text-center py-12 text-white">Minha Conta</h1>

            <div className="h-[35%] lg:h-[45%] xl:h-[55%] w-[90%] lg:w-[60%] ml-[5%] lg:ml-[20%] rounded-3xl border-[3px] bg-white">
                <p className="text-3xl lg:text-4xl xl:text-7xl font-bold text-black p-5 lg:p-12">Plano atual: {informacoesPlano?.plano_atual || "Não disponível"}</p>
                <p className="text-3xl lg:text-4xl xl:text-5xl text-black px-5 lg:px-12">{informacoesPlano?.data_proximo_pagamento || "Não disponível"}</p>
            </div>

            <p className="text-4xl text-white py-5 lg:py-5 xl:py-6 px-[5%]">{dataCriacaoConta}</p>
        
            <input onClick={() => props.abrirAbaPlano()} className="text-4xl underline text-white active:text-gray-300 hover:text-gray-300 py-5 lg:py-5 xl:py-6 px-[5%]" type="button" value="Alterar Plano" />

            <div className="w-full flex justify-center mb-5">
                <input onClick={() => sairConta()} className="h-20 lg:h-14 xl:h-20 w-[90%] lg:w-[30%] bg-blue-300 hover:bg-blue-400 border-2 border-white rounded-2xl text-5xl lg:text-3xl xl:text-5xl" type="button" value="Sair" />
            </div>

            <div className="w-full flex justify-center">
                <input onClick={() => excluirConta()} className="h-20 lg:h-14 xl:h-20 w-[90%] lg:w-[30%] mb-5 inline border-black text-black bg-red-600 active:hover:bg-red-800 hover:bg-red-800 border-2 rounded-2xl text-5xl lg:text-3xl xl:text-5xl" type="button" value="Excluir conta" />
            </div>
        </div>
    );
}