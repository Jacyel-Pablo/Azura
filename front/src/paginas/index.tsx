import { useState, useEffect } from "react";
import Alerta from "./alerta";

interface Props {
    backend: string
}

export default function Index(props: Props)
{
    const backend: string = props.backend

    const [ csrftoken, setCsrftoken ] = useState<string>('')

    interface Dados {
        email: string;
        senha: string;
    }

    const [ dados, setDados ] = useState<Dados>({
        email: "",
        senha: ""
    })

    function pegarDados(e: any)
    {
        setDados({
            ...dados,
            [e.target.name]: e.target.value
        })
    }

    const [ abrirAlerta, setAbrirAlerta ] =  useState<boolean>(false)
    const [ textoAlerta, setTextoAlerta ] = useState<string>("")

    function abreFecharAlerta()
    {
        if (abrirAlerta) {
            setAbrirAlerta(false)

        } else {
            setAbrirAlerta(true)
        }
    }

    function enviarDados()
    {
        if (dados.email.length < 5 || dados.senha.length < 5)
        {
            alert("Preencha todos os campos com pelo menos 5 caracteres!")

        } else {
            fetch(`${backend}/usuarios/login/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrftoken
                },
                credentials: "include",
                body: JSON.stringify(dados)

            }).then(res => res.json()).then(res => {
                if (res.result != undefined)
                {
                    cookieStore.set("jwt", res.token)
                    location.href = "/dashboard"

                } else {
                    setTextoAlerta(res.error)
                    abreFecharAlerta()
                }
            })
        }
    }

    useEffect(() => {
        async function getCookie() {
            fetch(`${backend}/usuarios/csrftoken/`, {credentials: "include"}).then(res => res.json()).then(async res => {
                if (res.valor) {
                    cookieStore.set("csrftoken", res.valor)

                    setCsrftoken(res.valor)

                } else {
                    setTextoAlerta(res.error)
                    abreFecharAlerta()
                }
            })
        }

        getCookie()
    }, [])

    return (
        <div className="h-[100dvh] w-[100dvw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex items-center justify-center">

            {abrirAlerta ? 
                <Alerta texto={textoAlerta} fechar={() => abreFecharAlerta()} func={false} />
            :
                <></>
            }

            <div className="h-[90%] w-full lg:w-[50%] overflow-y-auto border-4 border-white rounded-4xl flex flex-col justify-center">
                <h1 className="text-8xl text-white text-center">Login</h1>

                <p className="text-4xl text-white mt-10 mb-3 ml-[5%]">Email:</p>
                <input className="mt-2 p-5 text-4xl text-white border-2 border-white rounded-2xl ml-[5%] h-16 w-[90%]" placeholder="Insira um email:" type="email" name="email" onChange={pegarDados} />

                <p className="text-4xl text-white mt-7 mb-3 ml-[5%]">Senha:</p>
                <input className="mt-2 p-5 text-4xl text-white border-2 border-white rounded-2xl ml-[5%] h-16 w-[90%]" placeholder="Insira a senha:" type="password" name="senha" onChange={pegarDados} />

                <p className="text-white text-2xl mt-3 ml-[5%]">Não tem uma conta ? <a className="text-blue-950 text-2xl" href="/cadastro"> Crie uma:</a></p>

                <input onClick={() => enviarDados()} className="h-16 w-[36%] lg:w-[15%] bg-blue-300 active:bg-blue-400 hover:bg-blue-400 border-2 border-white rounded-2xl mt-6 ml-[59%] lg:ml-[80%] text-3xl" type="button" value="Enviar" />
            </div>
        </div>
    )
}