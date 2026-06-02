import React from 'react';
import { Github, Linkedin, Facebook, Mail, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

const HeroSection = () => {
    const { theme } = useTheme();

    return (
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-8 md:pt-12 md:pb12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* CỘT TRÁI: LỜI CHÀO */}
                <div className="order-2 lg:order-1 text-left">
                    <h1 className={`text-4xl md:text-6xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mb-4`}>
                        Hello, <br />
                        This is <span className="text-purple-500">Nguyen Tien Manh</span>, I'm a
                        <span className="text-cyan-400"> Unity Game Developer</span>.
                    </h1>

                    {/* Social Icons */}
                    <div className="flex gap-5 mb-8 mt-6">
                        <a href="https://github.com/ManhNTUnityDev" target="_blank" className="text-gray-400 hover:text-purple-400 transition-all hover:scale-110"><Github size={28} /></a>
                        <a href="https://www.linkedin.com/in/tienmanh694/" target="_blank" className="text-gray-400 hover:text-purple-400 transition-all hover:scale-110"><Linkedin size={28} /></a>
                        <a href="https://www.facebook.com/tien.manh.694" target="_blank" className="text-gray-400 hover:text-purple-400 transition-all hover:scale-110"><Facebook size={28} /></a>
                        <a href="mailto:nguyentienmanh692004@gmail.com" className="text-gray-400 hover:text-purple-400 transition-all hover:scale-110"><Mail size={28} /></a>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {/* NÚT CONTACT ME - Cuộn xuống Footer */}
                        <button
                            onClick={() => {
                                const footer = document.getElementById('contact-footer');
                                if (footer) {
                                    footer.scrollIntoView({ behavior: 'smooth' });
                                } else {
                                    // Fallback cuộn xuống đáy trang nếu không tìm thấy ID
                                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                                }
                            }}
                            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] transition-all"
                        >
                            CONTACT ME
                        </button>

                        {/* NÚT GET RESUME - Tải file CV */}
                        <a
                            href="/cv/Nguyen_Tien_Manh_CV.pdf"
                            download="Nguyen_Tien_Manh_CV.pdf"
                            className="border-2 border-cyan-500 text-cyan-500 px-8 py-3 rounded-full font-bold hover:bg-cyan-500 hover:text-white transition-all flex items-center gap-2"
                        >
                            GET RESUME <Download size={18} />
                        </a>
                    </div>
                </div>

                {/* CỘT PHẢI: CODE BOX */}
                <div className="order-1 lg:order-2">
                    <div className={`w-full rounded-xl border ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700' : 'bg-gray-100 border-gray-300'} shadow-2xl overflow-hidden font-mono text-sm md:text-base`}>
                        {/* Header của Code Editor */}
                        <div className={`flex gap-2 px-4 py-3 border-b ${theme === 'dark' ? 'border-gray-700 bg-gray-800/50' : 'border-gray-300 bg-gray-200/50'}`}>
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>

                        {/* Nội dung Code (C# OOP & Inheritance Style) */}
                        <div className="p-4 sm:p-6 overflow-x-auto leading-relaxed">
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">1</span>
                                <p><span className="text-pink-500 font-bold">using</span> <span className="text-cyan-400">UnityEngine</span>;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">2</span>
                                <p></p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">3</span>
                                <p><span className="text-pink-500 font-bold">public class</span> <span className="text-green-400 font-bold">ManhUnityDev</span> : <span className="text-green-400 font-bold">GameDeveloper</span></p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">4</span>
                                <p>&#123;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">5</span>
                                <p className="pl-4 font-bold">
                                    [<span className="text-green-400">SerializeField</span>] <span className="text-pink-500">private string</span>[] <span className="text-white">techStack</span> = &#123;
                                    <span className="text-yellow-300">"Unity"</span>, <span className="text-yellow-300">"C#"</span>, <span className="text-yellow-300">"Netcode"</span>, <span className="text-yellow-300">"MetaXR"</span>
                                    &#125;;
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">6</span>
                                <p></p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">7</span>
                                <p className="pl-4 font-bold">
                                    <span className="text-pink-500">private void</span> <span className="text-blue-400">Start</span>()
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">8</span>
                                <p className="pl-4 font-bold">&#123;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">9</span>
                                <p className="pl-8 font-bold text-gray-400 italic">// Inherited properties from GameDeveloper</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">10</span>
                                <p className="pl-8 font-bold">
                                    DeveloperName = <span className="text-yellow-300">"Nguyen Tien Manh"</span>;
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">11</span>
                                <p className="pl-8 font-bold">
                                    IsPassionate = <span className="text-orange-400">true</span>;
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">12</span>
                                <p className="pl-8 font-bold">
                                    IsProblemSolver = <span className="text-orange-400">true</span>;
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">13</span>
                                <p className="pl-4 font-bold">&#125;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">14</span>
                                <p></p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">15</span>
                                <p className="pl-4 font-bold">
                                    <span className="text-pink-500">public override bool</span> <span className="text-blue-400">IsHireable</span>()
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">16</span>
                                <p className="pl-4 font-bold">&#123;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">17</span>
                                <p className="pl-8 font-bold">
                                    <span className="text-pink-500">return</span> IsPassionate && IsProblemSolver && techStack.Length >= <span className="text-orange-400">4</span>;
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">18</span>
                                <p className="pl-4 font-bold">&#125;</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-gray-500 text-right select-none w-6">19</span>
                                <p>&#125;</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;