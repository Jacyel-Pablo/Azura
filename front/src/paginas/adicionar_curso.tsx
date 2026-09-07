import { useState } from "react"

interface Props {
    onCancel?: () => void
    backend: string
    adicionarCursoFechar: () => void
    pegarCursos: () => void
    adicionarNovoCursos: (nome: string, banner: string) => void
}

export default function AdicionarCurso({ onCancel, backend, adicionarCursoFechar, pegarCursos, adicionarNovoCursos }: Props) {
    const [nome, setNome] = useState("")
    const [banner, setBanner] = useState("")

    async function criarCurso(event: any) {
        event.preventDefault()

        const jwt = await cookieStore.get("jwt")
        const csrftoken = await cookieStore.get("csrftoken")

        await fetch(`${backend}/cursos/criar_curso/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${jwt?.value || ""}`,
                "X-CSRFToken": csrftoken?.value || "",
            },
            credentials: "include",
            body: JSON.stringify({
                nome: nome,
                banner: banner, 
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert("Erro ao criar curso:")

            } else {
                adicionarCursoFechar()
                adicionarNovoCursos(nome, banner)
            }
        })
    }

    return (
        <main className="h-auto lg:h-full w-full overflow-hidden flex items-center justify-center font-mono text-slate-950">
            <form
                className="h-[85vh] lg:h-[90vh] w-[90%] mt-3 lg:mt-0 overflow-y-auto rounded-[2rem] border-4 border-slate-950 bg-white px-5 py-7 shadow-[8px_8px_0_#0f172a] sm:px-10 sm:py-9 lg:px-16 lg:py-12"
                onSubmit={criarCurso}
            >
                <div className="mt-9 mb-9 border-b-2 border-slate-200 pb-6 sm:mb-11 sm:pb-8">
                    <p className="mb-3 lg:mb-0 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-base">
                        Área administrativa
                    </p>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                        Adicionar curso
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                        Cadastre as informações que serão exibidas na lista de cursos.
                    </p>
                </div>

                <div className="space-y-7 sm:space-y-8">
                    <div>
                        <label className="mb-2 block text-lg font-bold sm:text-2xl" htmlFor="nome-curso">
                            Nome do curso
                        </label>
                        <input
                            id="nome-curso"
                            name="nome"
                            type="text"
                            value={nome}
                            onChange={(event) => {
                                setNome(event.target.value)
                            }}
                            placeholder="Insira o nome do curso"
                            minLength={2}
                            maxLength={100}
                            required
                            className="h-16 w-full rounded-2xl border-3 border-slate-950 bg-slate-50 px-5 text-lg outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-emerald-200 sm:h-20 sm:px-6 sm:text-2xl"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-lg font-bold sm:text-2xl" htmlFor="banner-curso">
                            Link do banner do curso
                        </label>
                        <input
                            id="banner-curso"
                            name="banner"
                            type="url"
                            value={banner}
                            onChange={(event) => {
                                setBanner(event.target.value)
                            }}
                            placeholder="Insira o link do banner"
                            maxLength={255}
                            required
                            className="h-16 w-full rounded-2xl border-3 border-slate-950 bg-slate-50 px-5 text-lg outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-emerald-200 sm:h-20 sm:px-6 sm:text-2xl"
                        />
                        <p className="mt-2 text-sm text-slate-500 sm:text-base">
                            Use um endereço público de imagem.
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => {onCancel; pegarCursos(); adicionarCursoFechar()}}
                        className="h-20 w-[50%] lg:w-[20%] rounded-2xl border-3 border-slate-950 bg-white px-7 text-lg font-bold transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-300 active:translate-y-0.5 sm:text-xl"
                    >
                        <p className="text-[114.9%]">Cancelar</p>
                    </button>
                    <button
                        type="submit"
                        className="h-20 w-[50%] lg:w-[20%] ml-4 rounded-2xl border-3 border-slate-950 bg-emerald-500 px-8 text-lg font-bold text-white transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-200 active:translate-y-0.5 sm:text-xl"
                    >
                        <p className="text-[114.9%]">Criar curso</p>
                    </button>
                </div>
            </form>
        </main>
    )
}