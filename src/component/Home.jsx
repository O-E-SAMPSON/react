
import Path from "../component/Path"
import Position from "./Position"

export default function Home({ name, surname }) {
    return (
        <div className="text-7xl font-bold text-center text-balance break-all">
            <div className="border-2 border-amber-700 rounded-full h-10 w-10 ml-310 mt-20">
            </div>

            <button className="bg-amber-900 text-white text-sm text-center border-2 border-amber-200 rounded-full mt-3 p-4 w-60">Introducing 2.1 of Our Work</button>

            <div className="bg-amber-950 rounded-full h-5 w-5 ml-20">
            </div>

            <div className="text-lg">
                We Take Your Business From Bottom <span>To Top In A Munites</span>
            </div>

            <div className="text-sm">
                Streamline your operations, boost productivity, and enhance customer satisfaction with our cutting-edge SaaS platform. Experience seamless integration and unparalleled support.
            </div>
            <button>Get Started Free</button>  <button>Book Demo</button>
            {/* property- props */}
            {/*<h1>This Our Home</h1>
            <h2>Our Piority Is To Serve You Better </h2>*/}
            {/* <p>Welcome to the Home page! Mr {props.name}, {props.surname}  </p> */}
            {/*<p>Welcome to the Home Page! Mr {name}, {surname}</p>*/}

            <Position />
            <Path />
        </div>
    )
}