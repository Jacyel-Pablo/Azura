import { useRef } from "react"

interface Props{
    id: number,
    link_video: string,
    nome_video: string,
    backend: string,
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void
    setMostrarConfirmacao: () => void
}

export default function AulaCard(props: Props) {
    const backend = props.backend

    const elementosAulas = useRef<any>(null)

    async function apagarAula()
    {
        const jwt_token = await cookieStore.get("jwt")
        const csrftoken = await cookieStore.get("csrftoken")

        await fetch(`${backend}/aulas/apagaraulavideo/`, {
            method: "DELETE",
            headers: {
                'Authorization': `Bearer ${jwt_token?.value || ""}`,
                "X-CSRFToken": csrftoken?.value || "",
                'Content-Type': 'application/json'
            },
            credentials: "include",
            body: JSON.stringify({
                aulaid: props.id
            })

        }).then(res => res.json()).then(res => {
            if (res.valor != true) {
                alert(res.error)

            } else {
                // Some com a box principal
                elementosAulas.current.target.parentElement.parentElement.className = "h-0 w-0"

                // Removendo nome da Aula
                elementosAulas.current.target.parentElement.parentElement.children[1].children[0].className = "text-[0px]"

                // Removendo botão x
                elementosAulas.current.target.className = 'h-0 w-0 text-[0px]'
            }
        })
    }
    
    return (
        <div
            className="
            w-full
            min-w-0

            rounded-2xl sm:rounded-[26px] lg:rounded-[32px]
            border-[3px] sm:border-[4px] lg:border-[5px]
            border-black
            bg-white

            mt-10

            px-3 py-4
            sm:px-5 sm:py-5
            md:px-7
            lg:px-10

            flex
            flex-row
            items-center

            gap-3
            sm:gap-5
            md:gap-7
            lg:gap-10
            xl:gap-12
            "
        >

            {/* Capa */}
            <div className="w-[30%]">
                <video src={props.link_video} controls></video>
            </div>

            {/* Nome do curso */}
            <div className="flex-1 min-w-0">
            <h2
                className="
                font-normal
                leading-tight
                break-words

                text-sm
                sm:text-lg
                md:text-2xl
                lg:text-3xl
                xl:text-[42px]
                "
            >
                {props.nome_video}
            </h2>
            </div>

            {/* Botões */}
            <div
            className="
                w-[70px]

                sm:w-[110px]
                md:w-[140px]
                lg:w-[170px]
                xl:w-[185px]
            "
            >

            <button
                className="
                w-full

                h-10
                sm:h-12
                md:h-14
                lg:h-[65px]
                xl:h-[70px]

                rounded-xl
                sm:rounded-2xl
                lg:rounded-[30px]

                border-[2px]
                sm:border-[3px]
                lg:border-[4px]
                border-black

                bg-red-500
                text-white

                text-xl
                sm:text-2xl
                md:text-3xl
                lg:text-[32px]
                xl:text-[35px]

                leading-none

                flex
                items-center
                justify-center

                hover:bg-red-600
                active:scale-95
                "
                aria-label="Excluir curso"
                onClick={e => {elementosAulas.current = e; props.definirConfigTelaApagar("Gostaria de apagar", `${props.nome_video} ?`, () => apagarAula()); props.setMostrarConfirmacao()}}
            >
                X
            </button>
            </div>
        </div>
    );
}