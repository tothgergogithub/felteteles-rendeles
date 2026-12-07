import Header from "./components/Header"
import StudentCards from"./components/StudentCards"
import Footer from "./components/Footer"



function App() {
  
  return (
    <>
      <Header/>
      <StudentCards name={"Kiss Norbert"} className={"13.D"} languange={"Python"} projektFinished={false} github={false} score={92}/>
      <StudentCards name={"Kiss Gergő"} className={"13.D"} languange={"Python"} projektFinished={true} github={"kissgergogithub"} score={64}/>
      <StudentCards name={"Kiss Norbertó"} className={"13.D"} languange={"Python"} projektFinished={true} github={"Norbertogithub"} score={90}/>
      <Footer/>
    </>
  )
}

export default App
