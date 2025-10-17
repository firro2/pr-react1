import './Header.css'

function Header({ logo,icon }){
    return(
        <>
            <header>
                <img src={logo} width={100} height={40} className='header__logo'></img>
                <img src={icon} width={30} height={30} className='header__icon'></img>
            </header>
        </>
    )
}

export default Header