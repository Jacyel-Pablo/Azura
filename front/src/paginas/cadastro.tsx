import { useState, useEffect } from "react"
import PlanoBox from "../components/plano_box"
import { initMercadoPago } from '@mercadopago/sdk-react'
import { CardPayment } from '@mercadopago/sdk-react';
import Alerta from "./alerta";

interface Props {
    backend: string
}

const mercado_pago_key: string = import.meta.env.VITE_PUBLIC_KEY_MERCADO_PAGO

initMercadoPago(mercado_pago_key, {
    locale: "pt-BR"
});

export default function Cadastro(props: Props)
{
    const backend = props.backend

    const [ tela, setTela ] = useState("cadastro")
    const [ cookie, setCookie ] = useState('')

    interface DadosCadastro {
        email: string
        plano: string
        senha: string
        confirmarSenha: string
    }

    const [ dados, setDados ] = useState<DadosCadastro>({
        email: "",
        plano: "",
        senha: "",
        confirmarSenha: ""
    })

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>)
    {
        const { name, value } = event.target

        setDados(prevDados => ({
            ...prevDados,
            [name]: value
        }))
    }

    function proxima_pagina()
    {
        if (dados.email.length < 5 || dados.senha.length < 5 || dados.confirmarSenha.length < 5)
        {
            alert("Preencha todos os campos com pelo menos 5 caracteres!")

        } else if (dados.senha != dados.confirmarSenha)
        {
            alert("As senhas não coincidem!")

        } else {
            setTela("Planos")

        }
    }

    function abaCartao(plano: string)
    {
        setTela("cartão")

        setDados({
            ...dados,
            plano: plano
        })
    }

    // Logica do cartão com a api do mercado pago

    const initialization = {
        amount: 1,
    };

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

    const onSubmit = async (formData: any) => {
        // callback chamado ao clicar no botão de submissão dos dados
        fetch(`${backend}/usuarios/criarusuario/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": cookie,
            },
            credentials: "include",
            body: JSON.stringify({
                email: dados.email,
                plano: dados.plano,
                token_card: formData.token,
                senha: dados.senha,
                confirmarSenha: dados.confirmarSenha
            })

        }).then(res => res.json()).then(async res => {
            if (res.result != undefined) {
                console.log(res)
                // cookieStore.set('jwt', res.jwt)
                // location.href = "/dashboard"  

            } else {
                setTextoAlerta(res.error)
                abrirFecharAlerta()
            }
        })
    };

    const onError = async (error: any) => {
    // callback chamado para todos os casos de erro do Brick
        console.log(error);
    };

    const onReady = async () => {
    /*
        Callback chamado quando o Brick estiver pronto.
        Aqui você pode ocultar loadings do seu site, por exemplo.
    */
    };

    // Api para pegar o csrftoken
    useEffect(() => {
        function getCookie() {
            fetch(`${backend}/usuarios/csrftoken/`, {credentials: "include"}).then(res => res.json()).then(async res => {
                if (res.valor) {
                    console.log(res)
                    cookieStore.set("csrftoken", res.valor)

                    setCookie(res.valor)

                } else {
                    setTextoAlerta(res.error)
                    abrirFecharAlerta()
                }

            })
        }

        getCookie()
    }, [])

    return (
        <div className="h-[100dvh] w-[100dvw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex items-center justify-center">

            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }

            {tela === "cadastro" ?
                <div className="h-[90%] w-full lg:w-[50%] overflow-y-auto border-4 border-white rounded-4xl flex flex-col justify-center">
                    <h1 className="text-5xl text-white text-center">Cadastra-se</h1>

                    <p className="text-4xl text-white mt-4 lg:mt-10 mb-3 ml-[5%]">Email:</p>
                    <input className="lg:mt-2 p-5 text-4xl text-white border-2 border-white rounded-2xl ml-[5%] h-16 w-[90%]" placeholder="Insira um email:" type="email" name="email" value={dados.email} onChange={handleInputChange} />

                    <p className="text-4xl text-white mt-7 mb-3 ml-[5%]">Senha:</p>
                    <input className="lg:mt-2 p-5 text-4xl text-white border-2 border-white rounded-2xl ml-[5%] h-16 w-[90%]" placeholder="Insira uma senha:" type="password" name="senha" value={dados.senha} onChange={handleInputChange} />

                    <p className="text-4xl text-white mt-7 mb-3 ml-[5%]">Confirme a sua senha:</p>
                    <input className="lg:mt-2 p-5 text-4xl text-white border-2 border-white rounded-2xl ml-[5%] h-16 w-[90%]" placeholder="Insira a senha novamente:" type="password" name="confirmarSenha" value={dados.confirmarSenha} onChange={handleInputChange} />

                    <input onClick={() => proxima_pagina()} className="h-16 w-[36%] lg:w-[15%] bg-blue-300 hover:bg-blue-400 border-2 border-white rounded-2xl mt-6 ml-[59%] lg:ml-[80%] text-3xl" type="button" value="Criar"/>
                </div>
            :
                <></>
            }

            {tela === "Planos" ?
                <div className="h-screen w-screen bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex flex-col lg:flex-row overflow-y-auto">
                    <PlanoBox abaCartao={abaCartao} backend={backend} plano="1" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie} alterarPlano={false}/>
                    <PlanoBox abaCartao={abaCartao} backend={backend} plano="2" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie} alterarPlano={false}/>
                    <PlanoBox abaCartao={abaCartao} backend={backend} plano="3" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie} alterarPlano={false}/>
                </div>
            :
                <></>
            }

            {tela === "cartão" ? 
                <CardPayment
                    initialization={initialization}
                    onSubmit={onSubmit}
                    onReady={onReady}
                    onError={onError}
                />
            :
                <></>
            }
        </div>
    )
}