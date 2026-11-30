import "./assets/style/App.css"
import Header from "./components/Header.tsx"
import Hero from "./sections/Hero.tsx"
import Sobre from "./sections/Sobre.tsx"
import Forms from "./sections/Forms.tsx"
import Techs from "./sections/Techs.tsx"
import Projetos from "./sections/Projetos.tsx"
import Skills from "./sections/Skills.tsx"
import Roadmap from "./sections/Roadmap.tsx"
import Certificacoes from "./sections/Certficacoes.tsx"

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Sobre />
      <Forms />
      <Techs />
      <Projetos />
      <Skills />
      <Roadmap />
      <Certificacoes />
    </>
  )
}

export default App
