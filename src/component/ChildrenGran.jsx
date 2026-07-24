import { GranpaContext } from '../component/Context';
import { useContext } from 'react';


// import GreatGran form './GreatGran'


function ChildrenGran() {
    const info = useContext(GranpaContext)

    return (
        <div className='mt-50'>
            <h1>ChildrenGran</h1>
            {info.money}
            {info.bank}
            {info.accountNumber}
            {info.password}


            {/* {props.value} 
            <GreatGran value={props.value} /> */}
        </div>
    )
}

export default ChildrenGran