import { useState } from "react"
import Alerta from "../paginas/alerta"

interface Props {
    plano: string,
    backend: string,
    csrftoken: string,
    email: string,
    senha: string,
    confirmarSenha: string,
    abaCartao(plano: string): void,
    alterarPlano: boolean
}

export default function PlanoBox(props: Props)
{
    const backend: string = props.backend

    function enviar(plano: string)
    {
        fetch(`${backend}/usuarios/criarusuario/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": props.csrftoken,
            },
            credentials: "include",
            body: JSON.stringify({
                email: props.email,
                plano: plano,
                token_card: "",
                senha: props.senha,
                confirmarSenha: props.confirmarSenha
            })

        }).then(res => res.json()).then(async res => {
            if (res.result != undefined) {
                setAbrirAlerta(true)
                setTextoAlerta("Verifique seu email e ative sua conta")

            } else {
                setAbrirAlerta(true)
                setTextoAlerta(res.error)
            }
        })
    }

    const [ textoAlerta, setTextoAlerta ] = useState<string>("Ação indisponivel no momento")

    const [ abrirAlerta, setAbrirAlerta ] = useState<boolean>(false)

    function abrirFecharAlerta()
    {
        if (abrirAlerta) {
            setAbrirAlerta(false)

        } else {
            setAbrirAlerta(true)
        }
    }

    return (
        <div className={`h-[90%] w-[90%] lg:w-[28.3333%] mb-8 lg:mb-0 ${props.alterarPlano ? "mt-3" : "mt-12"} lg:mb-20 ml-[5%] lg:ml-[4%] border-4 border-white rounded-4xl`}>

            {abrirAlerta ? 
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={true} />
            
            :
                <></>
            }

            <div className="h-[25%] border-b-4 border-white items-center justify-center flex">
                {/* Titulo dos planos */}

                {props.plano === "1" ?
                    <h1 className="text-7xl text-white">Junior</h1>
                :
                    <></>
                }

                {props.plano === "2" ?
                    <h1 className="text-7xl text-white">Pleno</h1>
                :
                    <></>
                }

                {props.plano === "3" ?
                    <h1 className="text-7xl text-white">Senior</h1>
                :
                    <></>
                }
            </div>

            <div className="h-[50%] w-full flex flex-col justify-center items-center">
                {/* Deneficios do plano */}
                
                {props.plano === "1" ?
                    <ol className="list-disc text-[140%] ml-14 ml-0 lg:text-4xl text-white w-full lg:w-96">
                        <li className="mb-6">
                            <p>Primeira aula de cada curso</p>
                        </li>
                        <li>
                            <p>Acesso a todos os contéudos</p>
                        </li>
                    </ol>
                :
                    <></>
                }

                {props.plano === "2" ?
                    <ol className="list-disc text-[140%] ml-14 ml-0 lg:text-4xl text-white w-full lg:w-96">
                        <li className="mb-6">
                            <p>Primeira aula de cada curso</p>
                        </li>
                        <li>
                            <p>Acesso a todos os contéudos</p>
                        </li>
                    </ol>
                :
                    <></>
                }

                {props.plano === "3" ?
                    <ol className="list-disc text-[140%] ml-14 ml-0 lg:text-4xl text-white w-full lg:w-96">
                        <li className="mb-6">
                            <p>Primeira aula de cada curso</p>
                        </li>
                        <li>
                            <p>Acesso a todos os contéudos</p>
                        </li>
                    </ol>
                :
                    <></>
                }

                {/* Preço dos planos */}

                {props.plano === "1" ?
                    <p className="text-4xl text-center text-white mt-24">Gratís</p>
                :
                    <></>
                }

                {props.plano === "2" ?
                    <p className="text-4xl text-center text-white mt-24">R$ 1,00</p>
                :
                    <></>
                }

                {props.plano === "3" ?
                    <p className="text-4xl text-center text-white mt-24">R$ 2,00</p>
                :
                    <></>
                }
            </div>

            {/* Botão de assinatura */}

            {props.plano === "1" ? 
                <div className="h-32 mt-14">
                    {props.alterarPlano ? 
                        <input onClick={() => abrirFecharAlerta()} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>

                    :
                        <input onClick={() => enviar("Junior")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                    }
                </div>
            :
                <></>
            }

            {props.plano === "2" ? 
                <div className="h-32 mt-14">
                    {props.alterarPlano ? 
                        <input onClick={() => abrirFecharAlerta()} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                    
                    :
                        <input onClick={() => abrirFecharAlerta()} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                        // <input onClick={() => props.abaCartao("Pleno")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                    }
                </div>
            :
                <></>
            }

            {props.plano === "3" ? 
                <div className="h-32 mt-14">
                    {props.alterarPlano ? 
                        <input onClick={() => abrirFecharAlerta()} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                    
                    :
                        <input onClick={() => abrirFecharAlerta()} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                        // <input onClick={() => props.abaCartao("Senior")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 active:bg-blue-400 hover:bg-blue-400" type="button" value="Assinar"/>
                    }
                </div>
            :
                <></>
            }
        </div>
    )
}