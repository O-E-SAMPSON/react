import logo from "../assets/bakery-.jpg"
export default function Services() {
    return (

        <div>
            <div>
                <h2>We render valuable services</h2>
                <img src={logo} alt="image" className="h-50 w-50" />
                <img class="aspect-3/2 object-cover ..." src="/public/img/w3-3.jpg" />
                <iframe class="aspect-video ..." src="/public/img/VID-20190629-WA0000.mp4"></iframe>
            </div>

            <div class="columns-3">
                <img src="/public/img/images1.jpg" alt="" />
                <img src="/public/img/w3-2mosds.jpeg" alt="" />
                <img src="public/img/w3-1.jpg" alt="" />
            </div>
        </div>
    )
}