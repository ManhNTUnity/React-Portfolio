import React, { useState } from 'react';
import { useTheme } from '../components/context/ThemeContext.jsx';
import { User, BookOpen, Clock } from 'lucide-react';

const About = () => {
    const { theme } = useTheme();

    // 1. Quản lý danh sách ảnh và trạng thái lật ảnh
    const images = [
        '/images/me.jpg',
        '/images/me2.jpg'
    ];
    const [currentImageIndex] = useState(0);

    // 2. Dữ liệu Growth Journey (Cập nhật Tiếng Anh)
    const growthJourney = [
        {
            year: '2026',
            title: 'XR & Enterprise Dev (VHT)',
            description: 'Interned at Viettel High Tech (02/2026 - 05/2026). Participated in developing the StrikeXR project, focusing on AI behavior trees for NPCs, state management, and multiplayer synchronization using Netcode for GameObjects (NGO).'
        },
        {
            year: '2024',
            title: 'Entering the Industry',
            description: 'Joined Kim Software Solutions. Received professional training in Unity and C#. Actively contributed to developing core game features and integrating various third-party plugins into live projects.'
        },
        {
            year: '2022',
            title: 'The Foundation',
            description: 'Started my software engineering journey at Posts and Telecommunications Institute of Technology (PTIT), building a solid foundation in computer science, algorithms, and system design.'
        }
    ];

    // 3. Dữ liệu Current Focus (Cập nhật Tiếng Anh)
    const currentFocus = [
        'Continuously researching and mastering new game development technologies, system architectures, and performance optimization techniques.',
        'Enhancing soft skills and cross-functional collaboration, focusing on effective communication with Game Design, Art, and QA teams to bridge the gap between creative vision and technical execution.',
        'Refining my leadership mindset and clean code practices to steadily pave the way toward a Tech Lead role.'
    ];

    return (
        <div className={`min-h-screen pt-20 pb-24 ${theme === 'dark' ? 'bg-[#0d1117] text-gray-300' : 'bg-gray-50 text-gray-600'}`}>
            <div className="max-w-5xl mx-auto px-6 lg:px-8">

                {/* HEADER SECTION */}
                <div className="flex flex-col items-center text-center mb-20 md:mb-32">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border shadow-lg ${theme === 'dark' ? 'border-gray-700 bg-gray-800/50 shadow-purple-500/10' : 'border-gray-300 bg-white shadow-purple-500/20'}`}>
                        <User className={`w-6 h-6 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                    </div>
                    <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        About <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
                    </h1>
                    <p className={`text-sm md:text-base ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        A little bit of my journey, passion for technology, and something that drives me
                    </p>
                </div>

                {/* INTRODUCTION SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-24 md:mb-32">
                    {/* Cột trái: Tiêu đề + Hình ảnh lật */}
                    <div className="md:col-span-4 lg:col-span-5">
                        <div className="flex items-center gap-3 mb-8">
                            <User className={`w-6 h-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
                            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                A brief introduction
                            </h2>
                        </div>

                        {/* Khối Ảnh xếp chồng */}
                        <div
                            className="relative w-48 h-56 mx-auto md:mx-0 mt-8 cursor-pointer group select-none"
                            title="Click to see next photo"
                        >
                            {/* Bức ảnh phía sau (bức ảnh tiếp theo sẽ hiển thị) */}
                            <div className={`absolute inset-0 rounded-lg shadow-xl border-4 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transform rotate-6 translate-x-4 translate-y-2 transition-all duration-300 opacity-60 group-hover:rotate-12 group-hover:translate-x-6`}>
                                <img src={images[(currentImageIndex + 1) % images.length]} alt="Behind" className="w-full h-full object-cover rounded-sm" />
                            </div>

                            {/* Bức ảnh hiện tại ở phía trước */}
                            <div className={`absolute inset-0 rounded-lg shadow-2xl border-4 flex items-center justify-center overflow-hidden z-10 ${theme === 'dark' ? 'bg-gray-900 border-gray-600 shadow-purple-500/20' : 'bg-gray-100 border-white shadow-purple-500/30'} transform-gpu backface-hidden -rotate-3 transition-transform duration-300 group-hover:rotate-0 group-active:scale-95`}>
                                <img
                                    src={images[currentImageIndex]}
                                    alt="Nguyen Tien Manh"
                                    className="w-full h-full object-cover antialiased"
                                    style={{ imageRendering: 'high-quality', WebkitBackfaceVisibility: 'hidden' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Cột phải: Đoạn văn giới thiệu ngắn gọn (2 paragraphs) */}
                    <div className={`md:col-span-8 lg:col-span-7 space-y-6 leading-relaxed text-sm md:text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} pt-2 md:pt-14`}>
                        <p>
                            Hi, I'm <span className="font-bold text-purple-400">Nguyen Tien Manh</span> — a final-year student majoring in Application Development at PTIT and a passionate Unity Game Developer.
                            With hands-on experience spanning from game outsourcing at <b>Kim Software Solutions</b> to enterprise XR development at <b>Viettel High Tech (VHT)</b>,
                            I have honed my skills across the full game development pipeline.
                            My expertise lies in C#, Unity, and .NET, where I handle everything from implementing core gameplay features and integrating third-party plugins to managing complex multiplayer synchronization.
                        </p>
                        <p>
                            Beyond writing syntax, I care deeply about software architecture, clean code principles, and performance optimization.
                            My ultimate goal is to become a <span className="font-bold text-cyan-400">Tech Lead</span> who not only designs robust and scalable game systems but also bridges the technical execution with the creative visions of Game Design and Art teams.
                            I build tools, connections, and intentional tech.
                        </p>
                    </div>
                </div>

                {/* JOURNEY & CURRENT FOCUS SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12">

                    {/* Cột trái: Growth Journey Timeline */}
                    <div>
                        <div className="flex items-center gap-3 mb-10">
                            <BookOpen className={`w-6 h-6 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                My Growth Journey
                            </h2>
                        </div>

                        <div className={`relative border-l ml-3 space-y-12 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                            {growthJourney.map((item, index) => (
                                <div key={index} className="relative pl-8 group">
                                    <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700 group-hover:border-purple-500' : 'bg-gray-50 border-gray-300 group-hover:border-purple-500'}`}></div>
                                    <h3 className={`text-lg font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                        <span className="text-cyan-400">{item.year}</span> <span className="font-normal text-gray-500 mx-1">|</span> {item.title}
                                    </h3>
                                    <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cột phải: Current Focus List */}
                    <div>
                        <div className="flex items-center gap-3 mb-10">
                            <Clock className={`w-6 h-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
                            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                What I'm Currently Doing
                            </h2>
                        </div>

                        <div className="space-y-8 ml-3">
                            {currentFocus.map((item, index) => (
                                <div key={index} className="relative pl-8 group">
                                    <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700 group-hover:border-cyan-400' : 'bg-gray-50 border-gray-300 group-hover:border-cyan-400'}`}></div>
                                    <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default About;