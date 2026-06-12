export default function Conta(props: any) {
    return (
        <div className="h-[91%] w-full">
            <h1 className="text-6xl lg:text-8xl font-bold text-center py-12 text-white">Minha Conta</h1>

            <div className="h-[35%] lg:h-[55%] w-[90%] lg:w-[60%] ml-[5%] lg:ml-[20%] rounded-3xl border-[3px] bg-white">
                <p className="text-3xl lg:text-6xl lg:text-8xl font-bold text-black p-5 lg:p-12">Plano atual: Junior</p>
                <p className="text-3xl lg:text-6xl text-black px-5 lg:px-12">Proximo pagamento em: 2 de junho de 2026</p>
            </div>

            <p className="text-4xl text-white py-5 lg:py-14 px-[5%]">Conta criada em: 1 de janeiro de 2023</p>
        
            <div className="w-full flex justify-center">
                <input onClick={() => props.setMostrarConfirmacao(true)} className="h-20 w-[90%] lg:w-[30%] bg-blue-300 hover:bg-blue-400 border-2 border-white rounded-2xl text-5xl" type="button" value="Excluir conta" />
            </div>
        </div>
    );
}