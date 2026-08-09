import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useState, useEffect } from 'react';
import garotoPython from '../assets/Garoto python.png';
import garotaJs from '../assets/garota js.png';
import htmlCss from '../assets/Garoto e Garota html e css.png';
import BanersLinguagens from '../components/Baners_linguagens';
import Alerta from './alerta';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Props{
    backend: string,
    videosCurso: () => void,
    main: () => void
}

export default function ListaCursos(props: Props)
{
    const backend = props.backend

    interface Curso {
        nome: string;
        banner: string;
    }

    const [cursos, setCursos] = useState<Curso[]>([]);

    const [ textoAlerta, setTextoAlerta ] = useState<string>("")
    const [ abrirAlerta, setAbrirAlerta ] = useState<boolean>(false)

    function abrirFecharAlerta()
    {
        if (abrirAlerta) {
            setAbrirAlerta(false)

        } else {
            setAbrirAlerta(true)
        }
    }

    let flagMain = true

    useEffect(() => {
        if ( flagMain ) {
            props.main()

            flagMain = false
        }

        fetch(`${backend}/cursos/lista_cursos/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',

        }).then(res => res.json()).then(res => {      
            if (res.error) {
                setTextoAlerta(res.error)
                abrirFecharAlerta()

            } else {
                setCursos(res)
            }   
        })
    }, [])

    return (
        <div className="h-[91%] lg:h-full w-full overflow-auto">

            {abrirAlerta ?
                <Alerta texto={textoAlerta} fechar={() => abrirFecharAlerta()} func={false}/>
            :
                <></>
            }

            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                loop
                className='h-[28%] lg:h-[38%] w-[90%] lg:w-[50%] z-10 mt-12'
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
                    <BanersLinguagens videosCurso={() => props.videosCurso()} key={index} banner={curso.banner} nome={curso.nome} />
                ))}
            </div>
        </div>
    )
}