import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const { theme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'HOME', path: '/' },
        { name: 'PROJECTS', path: '/projects' },
        { name: 'BLOGS', path: '/blogs' },
        //{ name: 'ARCHIVES', path: '/archives' },
        { name: 'ABOUT', path: '/aboutme' },
    ];

    // Lắng nghe sự kiện cuộn chuột để đổi màu Navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0d1117] text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>

            {/* THANH ĐIỀU HƯỚNG PHÍA TRÊN */}
            <nav className={`sticky top-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? theme === 'dark'
                        ? 'bg-[#0d1117]/80 backdrop-blur-md border-b border-gray-800 shadow-lg py-2'
                        : 'bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm py-2'
                    : 'bg-transparent border-transparent py-4'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 hover:scale-105 transition-transform">
                        <img src="/images/web-icon.png" alt="Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain rounded-lg" />
                        <span className="text-2xl font-black bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent tracking-wider">
                            TM
                        </span>
                    </Link>

                    {/* Menu Desktop */}
                    <div className="hidden md:flex gap-8">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-xs font-bold tracking-widest transition-all hover:text-purple-400 relative py-2 ${
                                        isActive
                                            ? 'text-purple-400 font-extrabold'
                                            : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                                    }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Nút Mobile Toggle */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-gray-800 text-white' : 'hover:bg-gray-200 text-gray-900'}`}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Menu Mobile Dropdown */}
            {isMenuOpen && (
                <div className={`md:hidden fixed inset-x-0 top-16 z-40 border-b shadow-2xl transition-all ${
                    theme === 'dark' ? 'bg-[#0d1117]/95 border-gray-800' : 'bg-white/95 border-gray-200'
                } backdrop-blur-lg`}>
                    <div className="px-4 pt-2 pb-4 space-y-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`block px-4 py-3 rounded-xl text-sm font-bold tracking-wider transition-colors ${
                                        isActive
                                            ? theme === 'dark'
                                                ? 'bg-purple-500/10 text-purple-400 border-l-4 border-purple-500'
                                                : 'bg-purple-50 text-purple-600 border-l-4 border-purple-600'
                                            : theme === 'dark' ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* MAIN CONTENT */}
            <main className="w-full min-h-[calc(100vh-64px)]">
                {children}
            </main>
        </div>
    );
};

export default Layout;