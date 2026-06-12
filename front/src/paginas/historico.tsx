import CardsdosCursos from "../components/cards_dos_cursos"

export default function Historico()
{
    return (
        <div className="h-[91%] w-full overflow-y-auto overflow-x-hidden">
            <h1 className="text-7xl lg:text-8xl font-bold text-center py-12 text-white">Histórico</h1>

            <div className="w-[90%] ml-[5%]">
                {/* Cards dos cursos */}
                <CardsdosCursos></CardsdosCursos>

            </div>
        </div>
    )
}