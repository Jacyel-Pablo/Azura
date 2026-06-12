import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import garotoPython from '../assets/Garoto python.png';
import garotaJs from '../assets/garota js.png';
import htmlCss from '../assets/Garoto e Garota html e css.png';
import banerJS from '../assets/baners dos cursos/Baner JS.png';
import banerPython from '../assets/baners dos cursos/Baner Python.png';
import banerHTML from '../assets/baners dos cursos/Baner HTML.png';
import BanersLinguagens from '../components/Baners_linguagens';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ListaCursos(props: any)
{
    const cursos = [
        {
            nome: "Curso de JavaScript",
            baner: banerJS,
            curso: "js"
        },
        {
            nome: "Curso de Python",
            baner: banerPython,
            curso: "python"
        },
        {
            nome: "Curso de Html e CSS",
            baner: banerHTML,
            curso: "html"
        }
    ]

    return (
        <div className="h-[91%] w-full overflow-auto">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                loop
                className='h-[28%] lg:h-[38%] w-[90%] lg:w-[50%] z-10 mt-12 bg-green-400'
            >
                <SwiperSlide>
                    <img src={garotoPython} alt="Garoto Python" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src={garotaJs} alt="Garota JavaScript" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src={htmlCss} alt="Garoto e Garota Html e Css" />
                </SwiperSlide>
            </Swiper>

            <hr className='h-1 w-[90%] mt-12 ml-[5%] text-blue-600 bg-blue-600'/>
            
            <div className='w-[90%] h-7 ml-[5%] mt-6 flex flex-wrap'>
                {cursos.map((curso, index) => (
                    <BanersLinguagens videosCurso={() => props.videosCurso()} key={index} baner={curso.baner} nome={curso.nome} curso={curso.curso} />
                ))}
            </div>
        </div>
    )
}