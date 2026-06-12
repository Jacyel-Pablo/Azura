import { useState, useEffect } from "react"
import PlanoBox from "../components/plano_box"

interface Props {
    backend: string
}

export default function Cadastro(props: Props)
{
    const backend = props.backend

    const [ tela, setTela ] = useState("cadastro")
    const [ cookie, setCookie ] = useState('')

    interface DadosCadastro {
        email: string
        senha: string
        confirmarSenha: string
    }

    const [ dados, setDados ] = useState<DadosCadastro>({
        email: "",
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

    useEffect(() => {
        function getCookie() {
            fetch(`${backend}/csrftoken/`).then(res => res.json()).then(async res => {
                cookieStore.set("csrftoken", res.csrfToken)
                setCookie(res.csrfToken)

            })
        }

        getCookie()
    }, [])

    return (
        <div className="h-[100vh] w-[100vw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex items-center justify-center">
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
                <div className="h-[100vh] w-[100vw] bg-linear-to-r/srgb from-indigo-500 to-teal-400 flex flex-col lg:flex-row overflow-y-auto">
                    <PlanoBox plano="1" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie}/>
                    <PlanoBox plano="2" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie}/>
                    <PlanoBox plano="3" email={dados.email} senha={dados.senha} confirmarSenha={dados.confirmarSenha} csrftoken={cookie}/>
                </div>
            }
        </div>
    )
}