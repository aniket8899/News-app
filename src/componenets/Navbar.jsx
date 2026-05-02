import { useEffect, useState } from "react"
import Wrapper from "./Wrapper"
import { useNewscontext } from '../context/Newscontext'

const Navbar = ({ className }) => {
    const [searchvalue, setsearchvalue] = useState('')
    const { setnews, fetchNews } = useNewscontext();

    let timer = null;
    const searchnews = (e) => {
        const searchvalue = e.target.value;

        if (!searchvalue) return;
        clearTimeout(timer);

        timer = setTimeout(async () => {
            const data = await fetchNews(`/everything?q=${searchvalue}`);
            setnews(data.articles);

        }, 1000);
    }

    return (

        <div className={`bg-base-200 ${className}`}>
            <Wrapper>
                <div className="navbar  shadow-sm">
                    <div className="flex-1">
                        <a className="btn btn-ghost text-xl">News App</a>
                    </div>
                    <div className="flex gap-2">
                        <input onChange={searchnews} type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                                </div>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li>
                                    <a className="justify-between">
                                        Profile
                                        <span className="badge">New</span>
                                    </a>
                                </li>
                                <li><a>Settings</a></li>
                                <li><a>Logout</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

            </Wrapper>

        </div>

    )
}

export default Navbar
