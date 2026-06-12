export default function PlanoBox(props: any)
{
    function enviar(plano: string)
    {
        fetch("http://localhost:8000/usuarios/criarusuario/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": props.csrftoken,
            },
            credentials: "include",
            body: JSON.stringify({
                email: props.email,
                plano: plano,
                senha: props.senha,
                confirmarSenha: props.confirmarSenha
            })

        }).then(res => res.json()).then(async res => {
            if (res.result != undefined) {
                cookieStore.set('jwt', res.jwt)
                location.href = "/dashboard"  

            } else {
                alert(res.error)
            }
        })
    }

    return (
        <div className="h-[90%] w-[90%] lg:w-[28.3333%] mt-12 ml-[5%] lg:ml-[4%] border-4 border-white rounded-4xl">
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
                    <p className="text-4xl text-center text-white mt-24">R$ 0,1</p>
                :
                    <></>
                }

                {props.plano === "3" ?
                    <p className="text-4xl text-center text-white mt-24">R$ 0,1</p>
                :
                    <></>
                }
            </div>

            {/* Botão de assinatura */}

            {props.plano === "1" ? 
                <div className="h-32 mt-14">
                    <input onClick={() => enviar("Junior")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 hover:bg-blue-400" type="button" value="Assinar"/>
                </div>
            :
                <></>
            }

            {props.plano === "2" ? 
                <div className="h-32 mt-14">
                    <input onClick={() => enviar("Pleno")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 hover:bg-blue-400" type="button" value="Assinar"/>
                </div>
            :
                <></>
            }

            {props.plano === "3" ? 
                <div className="h-32 mt-14">
                    <input onClick={() => enviar("Senior")} className="h-[40%] lg:h-[70%] w-[60%] lg:w-[80%] text-4xl text-center text-white ml-[20%] lg:ml-[10%] block border-4 border-white rounded-3xl bg-blue-300 hover:bg-blue-400" type="button" value="Assinar"/>
                </div>
            :
                <></>
            }
        </div>
    )
}