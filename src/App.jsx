import { Routes, Route } from 'react-router-dom'
import { Layout } from "./components/layout"
import {
  MiTrabajo,
  Iniciativas,
  DefTecnicaDetallada,
  EvaluacionTecnica,
  GestionIdeas,
  GestionPruebas,
  SeguimientoProyectos,
  EstrategiaDescubrimiento,
  Despliegue,
  Documentacion
} from './Pages'

function App() {
  return (
    <Routes>
      {/* Layout envuelve todas las rutas */}
      <Route element={<Layout />}>
        <Route path="/" element={<MiTrabajo />} />
        <Route path="/mi-trabajo" element={<MiTrabajo />} />
        <Route path="/estrategia" element={<EstrategiaDescubrimiento />}/>
        <Route path="/ideas" element={<GestionIdeas />} />
        <Route path="/iniciativas" element={<Iniciativas />} />
        <Route path="/evaluacion-tecnica" element={<EvaluacionTecnica />} />
        <Route path="/def-tecnica" element={<DefTecnicaDetallada />} />
        <Route path="/seguimiento" element={<SeguimientoProyectos />} />
        <Route path="/pruebas" element={<GestionPruebas />} />
        <Route path="/documentacion" element={<Documentacion/>}/>
        <Route path="/despliegue" element={<Despliegue/>}/>
      </Route>
    </Routes>
  )
}

export default App
