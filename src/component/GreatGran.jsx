import { GranpaContext } from './Context';
import { useContext } from 'react';
import UseUpdate from '../component/UseUpdate';


function GreatGran() {
    const info = useContext(GranpaContext)

    return (
        <div className='pt-30'>
            <div>
                <h1>GreatGran</h1>
                {info.accountNumber}
                {info.bank}
                {info.money}
                {info.password}
                {/* {props.value.money} */}
            </div>

            <div>
                <h1>Use Update Here</h1>
                < UseUpdate />
            </div>
        </div>
    )
}

export default GreatGran