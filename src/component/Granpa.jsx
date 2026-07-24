import { GranpaContext } from "../component/Context";
import Granma from '../component/Granma';
import ChildrenGran from '../component/ChildrenGran';
import GreatGran from '../component/GreatGran';


const secret = {
    money: 1000000,
    bank: "Access Bank",
    accountNumber: "1234567890",
    password: "123456"
};

export default function Grandpa() {
    return (
        <div className="pt-30">
            <GranpaContext.Provider value={secret}>
                <Granma />
                <ChildrenGran />
                <GreatGran />
            </GranpaContext.Provider>
        </div>
    )
}