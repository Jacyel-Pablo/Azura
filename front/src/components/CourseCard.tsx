import { useRef } from "react"

interface Props{
    nome: string,
    banner: string,
    backend: string,
    flagCurso: (nomeCurso: string) => void
    definirConfigTelaApagar: (texto1: string, texto2: string, apagarAlgo: () => void) => void
    setMostrarConfirmacao: () => void
}

export default function CourseCard(props: Props) {
    const backend = props.backend

    const cursoNome = useRef<string>(null)
    const elementoCurso = useRef<any>(null)

    async function apagarCurso()
    {
        const jwt_token = await cookieStore.get("jwt")
        const csrftoken = await cookieStore.get("csrftoken")

        await fetch(`${backend}/cursos/apagarcursodobanco/`, {
            method: "DELETE",
            headers: {
                'Authorization': `Bearer ${jwt_token?.value || ""}`,
                "X-CSRFToken": csrftoken?.value || "",
                'Content-Type': 'application/json'
            },
            credentials: "include",
            body: JSON.stringify({
                cursonome: cursoNome.current
            })

        }).then(res => res.json()).then(res => {
            if (res.valor != true) {
                alert(res.error)

            } else {
                // Some com a box principal
                elementoCurso.current.target.parentElement.parentElement.className = "h-0 w-0"
                
                // Removendo botão ver aulas
                elementoCurso.current.target.parentElement.className = "h-0 w-0"
                elementoCurso.current.target.parentElement.children[0].className = "h-0 w-0"

                // Removendo nome do curso
                elementoCurso.current.target.parentElement.parentElement.children[1].children[0].className = "text-[0px]"

                // Removendo botão
                elementoCurso.current.target.className = 'h-0 w-0 text-[0px]'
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

            px-3 py-4
            sm:px-5 sm:py-5
            md:px-7
            lg:px-10

            mb-6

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
                <img
                    src={props.banner}
                    alt={`Capa do curso ${props.nome}`}
                    className="object-cover"
                />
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
                {props.nome}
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
            <input className="
                w-full

                h-10
                sm:h-12
                md:h-14
                lg:h-[65px]
                xl:h-[72px]

                rounded-xl
                sm:rounded-2xl
                lg:rounded-[30px]

                // border-[2px]
                // sm:border-[3px]
                // lg:border-[4px]
                border-black

                bg-green-500
                text-white

                text-[11px]
                sm:text-sm
                md:text-lg
                lg:text-2xl
                xl:text-[28px]
                mb-2

                flex
                items-center
                justify-center

                hover:bg-green-600
                active:scale-95
                
            " onClick={() => props.flagCurso(props.nome)} type="button" value="Ver aulas" />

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
                onClick={(e) => {cursoNome.current = props.nome; elementoCurso.current = e; props.definirConfigTelaApagar("Deseja apagar", `${cursoNome.current}?`, () => apagarCurso()); props.setMostrarConfirmacao()}}
            >
                X
            </button>
            </div>
        </div>
    );
}