import Logo from "./logo";
import NavSearch from "./navsearch";
import DarkMode from "./darkmode";
import LinksDropdown from "./linksDropdown";
import UserIcon from "./usericon";

export default function Navbar() {
    return (
        <nav className="border-b">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:item-center flex-wrap gap-4 py-8">

                <Logo />
                <NavSearch />

                <div className="flex gap-4 item-center">
                    <DarkMode />
                    <LinksDropdown />
                </div>

            </div>


        </nav>

    );
}