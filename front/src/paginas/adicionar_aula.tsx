import { useState } from "react"

interface Props {
    onCancel?: () => void
    backend: string
    nomeCurso: string
    adicionarCursoFechar: () => void
    pegarAulasFunc: () => void
}

export default function AdicionarAula({ onCancel, backend, adicionarCursoFechar, pegarAulasFunc, nomeCurso }: Props) {
    const [ video, setVideo] = useState("")
    const [ aula, setAula] = useState("")

    let flagAdicionarNovaAula: boolean = true

    async function criarCurso(event: any) {
        event.preventDefault()

        const jwt = await cookieStore.get("jwt")
        const csrftoken = await cookieStore.get("csrftoken")

        await fetch(`${backend}/aulas/criar_aula/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${jwt?.value || ""}`,
                "X-CSRFToken": csrftoken?.value || "",
            },
            credentials: "include",
            body: JSON.stringify({
                nomeCurso: nomeCurso,
                video: video,
                aula: aula, 
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert("Erro ao criar aula:")

            } else {
                adicionarCursoFechar()
                
                if (flagAdicionarNovaAula) {
                    pegarAulasFunc()
                    flagAdicionarNovaAula = false
                }
            }
        })
    }

    return (
        <main className="h-auto lg:h-full w-full overflow-hidden flex items-center justify-center font-mono text-slate-950">
            <form
                className="lg:h-[90vh] h-[85dvh] w-[90%] mt-3 lg:mt-0 overflow-y-auto rounded-[2rem] border-4 border-slate-950 bg-white px-5 py-7 shadow-[8px_8px_0_#0f172a] sm:px-10 sm:py-9 lg:px-16 lg:py-12"
                onSubmit={criarCurso}
            >
                <div className="mt-9 mb-9 border-b-2 border-slate-200 pb-6 sm:mb-11 sm:pb-8">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-base">
                        Área administrativa
                    </p>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                        Adicionar aula
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                        Cadastre as informações que serão exibidas na lista de aulas.
                    </p>
                </div>

                <div className="space-y-7 sm:space-y-8">
                    <div>
                        <label className="mb-2 block text-lg font-bold sm:text-2xl" htmlFor="banner-curso">
                            Nome da aula
                        </label>
                        <input
                            id="banner-curso"
                            name="banner"
                            type="text"
                            value={aula}
                            onChange={(event) => {
                                setAula(event.target.value)
                            }}
                            placeholder="Insira o nome da aula"
                            maxLength={255}
                            required
                            className="h-16 w-full rounded-2xl border-3 border-slate-950 bg-slate-50 px-5 text-lg outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-emerald-200 sm:h-20 sm:px-6 sm:text-2xl"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-lg font-bold sm:text-2xl" htmlFor="nome-curso">
                            Link do video da aula
                        </label>
                        <input
                            id="nome-curso"
                            name="nome"
                            type="url"
                            value={video}
                            onChange={(event) => {
                                setVideo(event.target.value)
                            }}
                            placeholder="Insira o link do video da aula"
                            minLength={2}
                            maxLength={500}
                            required
                            className="h-16 w-full rounded-2xl border-3 border-slate-950 bg-slate-50 px-5 text-lg outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-emerald-200 sm:h-20 sm:px-6 sm:text-2xl"
                        />
                    </div>
                    <p className="mt-[-2%] text-sm text-slate-500 sm:text-base">
                        Use um endereço público para o video da aula.
                    </p>
                </div>

                <div className="mt-10 flex gap-4 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => {onCancel; pegarAulasFunc(); adicionarCursoFechar()}}
                        className="h-20 w-[50%] lg:w-[20%] rounded-2xl border-3 border-slate-950 bg-white px-7 text-lg font-bold transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-300 active:translate-y-0.5 sm:text-xl"
                    >
                        <p className="text-[114.9%]">Cancelar</p>
                    </button>
                    <button
                        type="submit"
                        className="h-20 w-[50%] lg:w-[20%] rounded-2xl border-3 border-slate-950 bg-emerald-500 px-8 text-lg font-bold text-white transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-200 active:translate-y-0.5 sm:text-xl"
                    >
                        <p className="text-[114.9%]">Criar aula</p>
                    </button>
                </div>
            </form>
        </main>
    )
}