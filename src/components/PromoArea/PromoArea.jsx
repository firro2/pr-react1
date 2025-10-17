import './PromoArea.css'

function PromoArea({Title,smText,buttonText,buttonUrl}){
    return(
        <>
            <div>
                <div className='PromoArea'>
                    <h1 className='PromoArea__Title'>{Title}</h1>
                    <p className='PromoArea__smText'>{smText}</p>
                    <a href={buttonUrl} target='_blank' className='PromoArea__Url'><button className='PromoArea__button'>{buttonText}</button></a>
                </div>
            </div>
        </>
    )
}

export default PromoArea