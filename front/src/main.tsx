import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useState } from 'react'
import './index.css'
import Index from './paginas/index.tsx'
import Cadastro from './paginas/cadastro.tsx'
import Dashboard from './paginas/dashboard.tsx'
import AtivarUsuario from './paginas/ativarUsuario.tsx'

// const backend: string = "http://127.0.0.1:8000"
const backend: string = "https://azurabackend-1-0.onrender.com"

function VerificarPag()
{
  const pagProtect: any = {
    "/dashboard": <Dashboard backend={backend} main={main}/>
  }
  // Criar um useState para mostra a pagina atual
  const [ pag, setPag ] = useState(<p>Carregando...</p>)

  async function main()
  {
    const token = await cookieStore.get("jwt")

    await fetch(`${backend}/usuarios/verificar_jwt/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "jwt": token?.value
      })

    }).then(res => res.json()).then(res => {
      if (res.result != undefined) {
        setPag(pagProtect[location.pathname])

      } else {
        location.href = "/"
      }
    })
  }

  let flagMain = true

  useEffect(() => {
    if ( flagMain ) {
      main()

      flagMain = false
    }
    
  }, [])

  return pag
}

const rotas = createBrowserRouter(
  [
    {
      path: "/",
      element: <Index backend={backend}/>
    },
    {
      path: "/cadastro",
      element: <Cadastro backend={backend}/>
    },
    {
      path: "/ativar",
      element: <AtivarUsuario backend={backend}/>
    },
    {
      path: "/dashboard",
      element: <VerificarPag/>
    },
  ]
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={rotas} />
  </StrictMode>,
)
