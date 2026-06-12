import { useState } from "react"
import BanersLinguagens from "../assets/baners dos cursos/Baner JS.png"

export default function VideosDoCurso()
{
    // Aqui vai ficar os links dos vídeos que vai vim do back
    const [ videos, setVideos ] = useState([
        {
            url: "https://www.youtube.com/embed/2BdZ1wFTnGg?si=9ON6SJGyPNci43dj",
            titulo: "Aula 1"
        }
    ])

    return (
        <div className="h-[91%] w-full flex overflow-auto flex-col lg:flex-row">
            <div className="h-36 lg:block flex justify-center lg:h-full w-full lg:w-[40%] overflow-hidden">
                <img className="w-[50%] lg:w-[95%] ml-0 lg:ml-[5%] mt-2 lg:mt-8" src={BanersLinguagens} alt="Baner do curso de JavaScript" />
            </div>

            <div className="h-full w-full lg:w-[60%]">
                {videos.map((video, index) => (
                    <div key={index} className="flex flex-col lg:flex-row items-center mt-4 lg:mt-[7%]">
                        <iframe className="ml-0 lg:ml-[5%] w-[80%] lg:w-[100%] lg:w-auto" src={video.url} title={`Video ${index + 1}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

                        <p className="mt-4 lg:mt-0 text-center text-white text-3xl w-full">{video.titulo}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}