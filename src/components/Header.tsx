// 'use client';

// import { useState, useEffect } from 'react';
// import { Menu, X, Linkedin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
// import clsx from 'clsx';
// import Image from 'next/image';
// import Link from 'next/link';

// import Logo from '../assets/Campbell_Gray_Logo.svg';

// const Header = () => {
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [userName, setUserName] = useState<string | null>(null);

//     useEffect(() => {
//         const onScroll = () => {
//             setIsScrolled(window.scrollY > 80);
//         };

//         const checkUser = () => {
//             const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
//             if (loggedIn) {
//                 const userData = JSON.parse(localStorage.getItem('user') || '{}');
//                 setUserName(userData.name);
//             }
//         };

//         checkUser();
//         window.addEventListener('scroll', onScroll);
//         return () => window.removeEventListener('scroll', onScroll);
//     }, []);

//     const handleLogout = () => {
//         localStorage.removeItem('isLoggedIn');
//         setUserName(null);
//         window.location.reload();
//     };

//     // БҮХ ЦЭСҮҮДЭЭ ЭНД БҮРЭН ОРУУЛЛАА БРО:
//     const navItems = [
//         { label: 'HOME', href: '/' },
//         { label: 'ABOUT US', href: '/about' },
//         { label: 'BRANDS', href: '/brands' },
//         { label: 'DEVELOP WITH US', href: '/develop-with-us' },
//         { label: 'COMING UP', href: '/coming-up' },
//         { label: 'CONTACT', href: '/contact' },
//         { label: 'ROOMS', href: '/rooms' }
//     ];

//     const socialLinks = [
//         { icon: Linkedin, href: 'https://www.linkedin.com/company/campbellgray-hotels/' },
//         { icon: Instagram, href: 'https://www.instagram.com/campbellgrayhotels/' },
//         { icon: Facebook, href: 'https://www.facebook.com/CGHOTELS' },
//         { icon: Twitter, href: 'https://x.com/i/flow/login?redirect_after_login=%2Fcg_hotels' },
//         { icon: Youtube, href: 'https://www.youtube.com/channel/UCl9CXLrNG5RaubJaGcSYKBw' },
//     ];

//     return (
//         <header
//             className={clsx(
//                 'fixed top-0 z-50 w-full transition-all duration-300',
//                 isScrolled ? 'bg-white shadow-md' : 'bg-transparent text-white'
//             )}
//         >
//             <div className="container mx-auto px-4">
//                 <div
//                     className={clsx(
//                         'flex items-center justify-between transition-all duration-300',
//                         isScrolled ? 'py-4' : 'py-6'
//                     )}
//                 >
//                     {/* LOGO */}
//                     <div className="w-1/4">
//                         <Link href="/" className="flex items-center">
//                             <Image
//                                 src={Logo}
//                                 alt="Campbell Gray"
//                                 width={144}
//                                 height={144}
//                                 className={clsx("transition-all duration-300", !isScrolled && "brightness-0 invert")}
//                                 priority
//                             />
//                         </Link>
//                     </div>

//                     {/* DESKTOP NAV */}
//                     <nav className="hidden lg:flex items-center space-x-6">
//                         {navItems.map((item) => (
//                             <Link
//                                 key={item.label}
//                                 href={item.href}
//                                 className={clsx(
//                                     "text-[10px] font-bold tracking-[0.2em] transition-colors",
//                                     isScrolled ? "text-gray-600 hover:text-amber-700" : "text-gray-500 hover:text-gray-300"
//                                 )}
//                             >
//                                 {item.label}
//                             </Link>
//                         ))}
//                     </nav>

//                     {/* USER & SOCIAL ACTIONS */}
//                     <div className="hidden lg:flex items-center space-x-6">
//                         {/* Хэрэглэгчийн хэсэг */}
//                         <div className="flex items-center border-r border-gray-300 pr-6 mr-2 space-x-4">
//                             {userName ? (
//                                 <div className="flex items-center space-x-4">
//                                     <span className={clsx("text-[10px] tracking-widest italic font-medium", isScrolled ? "text-gray-800" : "text-gray-500")}>
//                                         {userName.toUpperCase()}
//                                     </span>
//                                     <button onClick={handleLogout} className="text-[9px] border text-gray-500 border-gray-400 px-3 py-1 rounded-full hover:bg-red-500 hover:text-white transition-all">
//                                         LOGOUT
//                                     </button>
//                                 </div>
//                             ) : (
//                                 <Link href="/auth/login" className={clsx("text-[10px] font-bold tracking-[0.2em] px-5 py-2 border rounded-full transition-all",
//                                     isScrolled ? "border-gray-800 text-gray-800 hover:bg-black hover:text-white" : "border-white text-white hover:bg-white hover:text-black")}>
//                                     LOGIN
//                                 </Link>
//                             )}
//                         </div>

//                         {/* Сошиал хэсэг */}
//                         <div className="flex items-center space-x-4">
//                             {socialLinks.slice(0, 2).map(({ icon: Icon, href }, idx) => (
//                                 <a key={idx} href={href} target="_blank" rel="noopener noreferrer"
//                                     className={clsx("transition-colors", isScrolled ? "text-gray-700 hover:text-amber-700" : "text-white hover:text-gray-300")}>
//                                     <Icon size={16} />
//                                 </a>
//                             ))}
//                         </div>
//                     </div>

//                     {/* MOBILE MENU BUTTON */}
//                     <button className={clsx("lg:hidden", isScrolled ? "text-gray-900" : "text-white")} onClick={() => setIsMenuOpen(!isMenuOpen)}>
//                         {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//                     </button>
//                 </div>

//                 {/* MOBILE MENU */}
//                 {isMenuOpen && (
//                     <div className="lg:hidden bg-white border-t border-gray-100 py-6 absolute left-0 w-full px-6 shadow-xl">
//                         <nav className="flex flex-col space-y-4">
//                             {navItems.map((item) => (
//                                 <Link key={item.label} href={item.href} onClick={() => setIsMenuOpen(false)}
//                                     className="py-2 text-sm font-bold tracking-widest text-gray-700 hover:text-amber-700">
//                                     {item.label}
//                                 </Link>
//                             ))}
//                             <div className="pt-4 border-t border-gray-100">
//                                 {userName ? (
//                                     <div className="flex justify-between items-center">
//                                         <span className="text-sm italic">{userName}</span>
//                                         <button onClick={handleLogout} className="text-[10px] text-red-500 font-bold">LOGOUT</button>
//                                     </div>
//                                 ) : (
//                                     <Link href="/auth/login" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold text-amber-700">LOGIN</Link>
//                                 )}
//                             </div>
//                         </nav>
//                     </div>
//                 )}
//             </div>
//         </header>
//     );
// };

// export default Header;

'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Instagram, Facebook, Twitter, Youtube, User } from 'lucide-react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import Logo from '../assets/Campbell_Gray_Logo.svg';

const Header = () => {
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [userName, setUserName] = useState<string | null>(null);

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        const checkUser = () => {
            const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (loggedIn) {
                const userData = JSON.parse(localStorage.getItem('user') || '{}');
                setUserName(userData.name);
            }
        };

        checkUser();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        setUserName(null);
        router.push('/');
        setTimeout(() => window.location.reload(), 100);
    };

    // ЧИНИЙ БҮХ ЦЭСҮҮД:
    const navItems = [
        { label: 'HOME', href: '/' },
        { label: 'ABOUT US', href: '/about' },
        { label: 'BRANDS', href: '/brands' },
        { label: 'DEVELOP WITH US', href: '/develop-with-us' },
        { label: 'COMING UP', href: '/coming-up' },
        { label: 'CONTACT', href: '/contact' },
        { label: 'ROOMS', href: '/rooms' }
    ];

    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/company/campbellgray-hotels/' },
        { icon: Instagram, href: 'https://www.instagram.com/campbellgrayhotels/' },
        { icon: Facebook, href: 'https://www.facebook.com/CGHOTELS' },
        { icon: Twitter, href: 'https://x.com/cg_hotels' },
        { icon: Youtube, href: 'https://www.youtube.com/channel/UCl9CXLrNG5RaubJaGcSYKBw' },
    ];

    return (
        <header
            className={clsx(
                'fixed top-0 z-50 w-full transition-all duration-300',
                isScrolled ? 'bg-white shadow-md' : 'bg-transparent text-white'
            )}
        >
            <div className="container mx-auto px-4">
                <div className={clsx(
                    'flex items-center justify-between transition-all duration-300',
                    isScrolled ? 'py-4' : 'py-6'
                )}>
                    {/* LOGO */}
                    <div className="w-1/6">
                        <Link href="/" className="flex items-center">
                            <Image
                                src={Logo}
                                alt="Campbell Gray"
                                width={130}
                                height={130}
                                className={clsx("transition-all duration-300", !isScrolled && "brightness-0 invert")}
                                priority
                            />
                        </Link>
                    </div>

                    {/* DESKTOP NAV */}
                    <nav className="hidden xl:flex items-center space-x-5">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={clsx(
                                    "text-[9px] font-bold tracking-[0.2em] transition-colors whitespace-nowrap",
                                    isScrolled ? "text-gray-600 hover:text-amber-700" : "text-gray-300 hover:text-white"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* USER & SOCIAL ACTIONS */}
                    <div className="hidden lg:flex items-center space-x-6">
                        <div className="flex items-center border-r border-gray-300 pr-6 space-x-4">
                            {userName ? (
                                <div className="flex items-center space-x-4">
                                    {/* PROFILE LINK */}
                                    <Link
                                        href="/profile"
                                        className={clsx(
                                            "flex items-center gap-2 text-[10px] tracking-widest italic font-medium hover:text-amber-700 transition-all",
                                            isScrolled ? "text-gray-800" : "text-white"
                                        )}
                                    >
                                        <User size={14} className="opacity-70" />
                                        {userName.toUpperCase()}
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-[8px] border border-gray-400 px-2 py-1 rounded-full text-gray-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all"
                                    >
                                        LOGOUT
                                    </button>
                                </div>
                            ) : (
                                <Link href="/auth/login" className={clsx(
                                    "text-[10px] font-bold tracking-[0.2em] px-5 py-2 border rounded-full transition-all",
                                    isScrolled ? "border-gray-800 text-gray-800 hover:bg-black hover:text-white" : "border-white text-white hover:bg-white hover:text-black"
                                )}>
                                    LOGIN
                                </Link>
                            )}
                        </div>

                        {/* SOCIAL LINKS */}
                        <div className="flex items-center space-x-3">
                            {socialLinks.slice(0, 3).map(({ icon: Icon, href }, idx) => (
                                <a key={idx} href={href} target="_blank" rel="noopener noreferrer"
                                    className={clsx("transition-colors", isScrolled ? "text-gray-600 hover:text-amber-700" : "text-white hover:text-gray-300")}>
                                    <Icon size={14} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button className={clsx("lg:hidden", isScrolled ? "text-gray-900" : "text-white")} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* MOBILE MENU */}
                {isMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-gray-100 py-8 absolute left-0 w-full px-8 shadow-2xl h-screen overflow-y-auto">
                        <nav className="flex flex-col space-y-6">
                            {navItems.map((item) => (
                                <Link key={item.label} href={item.href} onClick={() => setIsMenuOpen(false)}
                                    className="text-xs font-bold tracking-[0.3em] text-gray-800 hover:text-amber-700 border-b border-gray-50 pb-2">
                                    {item.label}
                                </Link>
                            ))}
                            <div className="pt-6">
                                {userName ? (
                                    <div className="space-y-4">
                                        <Link href="/user" onClick={() => setIsMenuOpen(false)} className="block text-sm italic text-[#004d4d]">
                                            View Profile ({userName})
                                        </Link>
                                        <button onClick={handleLogout} className="text-[10px] text-red-500 font-bold tracking-widest">LOGOUT</button>
                                    </div>
                                ) : (
                                    <Link href="/auth/login" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold text-amber-700 tracking-widest border border-amber-700 px-6 py-3 inline-block">LOGIN / REGISTER</Link>
                                )}
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;