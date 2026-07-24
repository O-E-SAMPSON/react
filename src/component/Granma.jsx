import { GranpaContext } from '../component/Context';
import { useContext } from "react";



function Granma() {
    const info = useContext(GranpaContext)

    return (

        <div className="mt-50">
            <h1>Granma</h1>
            {info.money}
            {info.bank}
            {info.accountNumber}


            {/*
            {props.info.accountNumber}
            <ChildrenGran value={props.info} />>
            */}


        </div>
    )
}

export default Granma