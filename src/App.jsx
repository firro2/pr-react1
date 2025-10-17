import Header from "./components/Header/Header"
import PromoArea from "./components/PromoArea/PromoArea"
import Boximg3 from "./components/Boximg3/Boximg3"
import TitleLine from "./components/TitleLine/TitleLine"
import BoxImgText from "./components/BoxImgText/BoxImgText"
import LongImgBox from "./components/LongImgBox/LongImgBox"
import Footer from "./components/Footer/Footer"


function App() {

  return (
    <>
    <Header></Header>
    <PromoArea Title={'--- --- --'} smText={'--- -- ----- --- ---- ---'} buttonText={'-----'} buttonUrl={'1'} ></PromoArea>
    <Boximg3 TopMod={true}></Boximg3>
    <TitleLine Title={'H HHHH'}></TitleLine>
    <BoxImgText></BoxImgText>
    <TitleLine Title={'HHH HH'}></TitleLine>
    <LongImgBox></LongImgBox>
    <TitleLine Title={'HH HHH'}></TitleLine>
    <Footer></Footer>
    </>
  )
}

export default App
