import Hooks from '../component/Hooks'
import Search from '../component/Search'
import SearchAgain from '../component/SearchAgain'


export default function ContactUs() {
    return (
        <div className='pt-30'>
            <h2 className="text bg-red-600">Below Is Our Contact Informations </h2>
            <Hooks />
            <Search />
            <SearchAgain />
        </div>
    )
}