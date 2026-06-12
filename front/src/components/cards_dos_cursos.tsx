import Bannerjs from "../assets/baners dos cursos/Baner JS.png"

export default function CardsDosCursos() {
    return (
        <div className="h-32 lg:h-64 mb-9 border-2 flex items-center rounded-3xl">
            <div className="h-full w-[50%] lg:w-[30%] flex items-center justify-center">
                <img className="w-[95%]" src={Bannerjs} alt="Banner do curso de JavaScript"/>
            </div>

            <p className="text-2xl lg:text-6xl text-white ml-10">Curso de JavaScript</p>
        </div>
    )
}