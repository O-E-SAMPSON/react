
import Path from "../component/Path"
import Position from "./Position"
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Boxes from "./Boxes"
import Transparent from '../component/Transparent'
import Innovation from "../component/Innovation"

export default function Home({ name, surname }) {
    return (
        <div className="text-7xl font-bold text-center text-balance break-all pt-20 bg-gradient-to-r from-amber-950 via-amber-500 to-amber-950">
            <div className="border-2 border-amber-700 rounded-full h-10 w-10 ml-310 mt-20">
            </div>

            <button className="bg-amber-900 text-white text-sm text-center border-2 border-amber-200 rounded-full mt-3 p-4 w-60">Introducing 2.1 of Our Work</button>

            <div className="bg-amber-950 rounded-full h-5 w-5 ml-20">
            </div>

            <div className="text-size-300 text-center text-white">
                We Take Your Business <br /> <span className="text-[45px]"> From Bottom </span>  <span className="text-amber-900 text-[45px]"> <i>To Top In A Munites</i></span>
            </div>

            <div className="text-lg text-white texet-center mt-4 py-2">
                Streamline your operations, boost productivity, and enhance customer <br />
                satisfaction with our cutting-edge SaaS platform. Experience seamless <br />
                integration and unparalleled support.
            </div>
            <button className=" bg-amber-900 text-white h-12 w-40 rounded-lg text-[15px] mt-2">Get Started Free <ArrowForwardIcon /> </button>
            <button className="bg-black border-2 text-amber-600 h-12 w-25 border-amber-600 rounded-lg text-[15px] mt-2 ml-4 ">Book Demo</button>
            {/* property- props */}
            {/*<h1>This Our Home</h1>
            <h2>Our Piority Is To Serve You Better </h2>*/}
            {/* <p>Welcome to the Home page! Mr {props.name}, {props.surname}  </p> */}
            {/*<p>Welcome to the Home Page! Mr {name}, {surname}</p>*/}

            <Position />
            <Path />
            <Boxes />
            <Transparent />
            <Innovation />
        </div>
    )
}