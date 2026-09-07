interface Props{
    texto: string
    fechar: () => void,
    func: boolean
}

export default function Alerta(props: Props)
{
    return(
        <div className="h-[100dvh] w-[100dvw] bg-gray-500/80 fixed top-0 left-0 z-40">
            <div className="h-full w-full flex items-center justify-center">
                <div className="h-[70%] w-full lg:w-[50%] bg-white rounded-3xl border-4">

                    {/* Texto explicando que a ação é irreversível */}
                    <div className="h-[80%] flex flex-col justify-center border-b-4">
                        <p className="text-2xl lg:text-2xl xl:text-4xl text-center px-12">{props.texto}</p>
                    </div>

                    {/* Botões de cancelar ou ter a confirmação */}
                    <div className="h-[20%] flex items-center justify-end">
                        {props.func ?
                            <input onClick={() => {location.href = "/"}} className="h-14 lg:h-14 xl:h-20 w-[30%] lg:w-[25%] xl:w-[22%] bg-red-500 hover:bg-red-600 border-2 border-black rounded-2xl lg:text-2xl xl:text-4xl ml-5 mr-5" type="button" value="Fechar" />
                        :
                            <input onClick={() => props.fechar()} className="h-14 lg:h-14 xl:h-20 w-[30%] lg:w-[25%] xl:w-[22%] bg-red-500 hover:bg-red-600 border-2 border-black rounded-2xl lg:text-2xl xl:text-4xl ml-5 mr-5" type="button" value="Fechar" />
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}