export default function BanersLinguagens(props: any)
{
    return (
        <div onClick={() => props.videosCurso()} className='w-full lg:w-[33.33%] h-[330px] lg:h-[400px]'>
            <img src={props.baner} alt="Baner JS" className='w-[90%] ml-[5%] mt-5'/>

            <h1 className='px-[5%] text-5xl text-white text-center mt-5'>{props.nome}</h1>
        </div>
    )
}