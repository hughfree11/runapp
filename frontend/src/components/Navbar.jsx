import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Settings } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Hamburger button - always visible */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-50 bg-white/10 backdrop-blur-sm p-2 rounded-lg text-white"
            >
                <Menu size={22} />
            </button>

            {/* Sidebar */}
            {isOpen && (
                <div className="fixed top-0 left-0 h-screen w-64 z-40 bg-black/40 backdrop-blur-md flex flex-col">
                    
                    {/* Close button at top */}
                    <div className="flex justify-end p-4">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/70 hover:text-white"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    {/* Nav links */}
                    <nav className="flex flex-col gap-2 px-4 mt-4 flex-1">
                        <NavLink
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white py-3 px-4 rounded-lg hover:bg-white/10 text-lg"
                        >
                            Feed
                        </NavLink>
                        <NavLink
                            to="/profile"
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white py-3 px-4 rounded-lg hover:bg-white/10 text-lg"
                        >
                            Profile
                        </NavLink>
                        <NavLink
                            to="/record"
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white py-3 px-4 rounded-lg hover:bg-white/10 text-lg"
                        >
                            Record
                        </NavLink>
                    </nav>

                    {/* Settings pinned to bottom */}
                    <div className="p-4">
                        <button className="flex items-center gap-3 text-white/60 hover:text-white py-3 px-4 rounded-lg hover:bg-white/10 w-full">
                            <Settings size={18} />
                            Settings
                        </button>
                    </div>

                </div>
            )}
        </>
    )
}
