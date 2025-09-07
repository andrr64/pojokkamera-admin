// app/components/Sidebar.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
    FiSun,
    FiMoon,
    FiChevronDown,
    FiGrid,
    FiCamera,
    FiCreditCard,
    FiUsers,
    FiSettings,
    FiLogOut,
    FiMenu,
    FiX,
} from "react-icons/fi";
import { useRouter } from "next/navigation";

// --- TYPE ---
interface SubMenuItem {
    name: string;
    handler: () => void;
}
interface MenuGroup {
    title: string;
    icon: React.ReactNode;
    items: SubMenuItem[];
}
interface UserAccount {
    name: string;
    email: string;
    avatar: string;
}

// --- DATA ---
const dummyUser: UserAccount = {
    name: "Admin Pojok",
    email: "admin@pojokkamera.com",
    avatar:
        "https://storage.googleapis.com/a1aa/image/a7605ca1-38aa-4381-e0f8-997c51901b12.jpg",
};



const userActions = [
    { name: "Pengaturan Akun", icon: <FiSettings />, handler: () => console.log("Settings clicked") },
    { name: "Logout", icon: <FiLogOut />, handler: () => console.log("Logout clicked") },
];

// --- COMPONENT ---
export default function Sidebar() {
    const router = useRouter();

    const menuGroups: MenuGroup[] = [
        {
            title: "Dashboard",
            icon: <FiGrid />,
            items: [
                { name: "Overview", handler: () => console.log("Overview clicked") },
                { name: "Analytics", handler: () => console.log("Analytics clicked") },
            ],
        },
        {
            title: "Manajemen Produk",
            icon: <FiCamera />,
            items: [
                { name: "Daftar Kamera", handler: () => console.log("Daftar Kamera clicked") },
                { name: "Tambah Kamera", handler: () => console.log("Tambah Kamera clicked") },
            ],
        },
        {
            title: "Transaksi",
            icon: <FiCreditCard />,
            items: [
                { name: "Pesanan", handler: () => console.log("Pesanan clicked") },
                { name: "Pembayaran", handler: () => console.log("Pembayaran clicked") },
            ],
        },
        {
            title: "Pengguna",
            icon: <FiUsers />,
            items: [
                { name: "Daftar User", handler: () => console.log("Daftar User clicked") },
                { name: "Roles & Permissions", handler: () => console.log("Roles clicked") },
            ],
        },
    ];

    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [activeItem, setActiveItem] = useState("Overview");
    const [openMenu, setOpenMenu] = useState("Dashboard");
    const [mobileOpen, setMobileOpen] = useState(false); // ✅ navbar mobile

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    return (
        <>
            {/* === NAVBAR MOBILE === */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-50">
                <div className="flex items-center justify-between px-4 py-3">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-md bg-[#4B5CF6] flex items-center justify-center">
                            <span className="text-white text-sm font-bold">PK</span>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">Pojok Kamera</span>
                    </div>

                    <div className="flex items-center space-x-3">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            {theme === "dark" ? <FiSun className="text-yellow-400" /> : <FiMoon />}
                        </button>

                        {/* Hamburger */}
                        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-md">
                            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Dropdown menu (mobile) */}
                {mobileOpen && (
                    <div className="px-4 pb-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">

                        {/* ✅ User Info Mobile */}
                        <div className="flex items-center space-x-3 py-4 border-b border-gray-200 dark:border-gray-800">
                            <img src={dummyUser.avatar} alt={dummyUser.name} className="w-10 h-10 rounded-full" />
                            <div>
                                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{dummyUser.name}</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500">{dummyUser.email}</p>
                            </div>
                        </div>

                        {/* Menu */}
                        {menuGroups.map((group) => (
                            <div key={group.title} className="mt-2">
                                <button
                                    onClick={() => setOpenMenu(openMenu === group.title ? "" : group.title)}
                                    className="w-full flex items-center justify-between px-2 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                                >
                                    <div className="flex items-center space-x-2">
                                        {group.icon}
                                        <span>{group.title}</span>
                                    </div>
                                    <FiChevronDown
                                        className={`transition-transform ${openMenu === group.title ? "rotate-180" : ""}`}
                                    />
                                </button>
                                <div
                                    className={`overflow-hidden transition-all ${openMenu === group.title ? "max-h-40" : "max-h-0"}`}
                                >
                                    <div className="pl-6 mt-1 space-y-1">
                                        {group.items.map((item) => (
                                            <a
                                                key={item.name}
                                                href="#"
                                                onClick={() => {
                                                    setActiveItem(item.name);
                                                    item.handler();
                                                    setMobileOpen(false); // auto close setelah klik
                                                }}
                                                className={`block px-3 py-1.5 text-sm rounded ${activeItem === item.name
                                                    ? "bg-blue-50 text-[#4B5CF6] dark:bg-gray-800"
                                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                                    }`}
                                            >
                                                {item.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* User Actions */}
                        <div className="mt-4 border-t border-gray-200 dark:border-gray-800 pt-2">
                            {userActions.map((action) => (
                                <button
                                    key={action.name}
                                    onClick={action.handler}
                                    className="flex items-center space-x-2 w-full px-2 py-2 rounded text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    {action.icon}
                                    <span>{action.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* === SIDEBAR DESKTOP === */}
            <div
                className="hidden md:flex md:flex-col md:w-64 md:min-h-screen md:border-r md:border-gray-200 md:dark:border-gray-800 md:px-4 md:py-6 md:bg-white md:dark:bg-gray-900"
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-md bg-[#4B5CF6] flex items-center justify-center">
                            <span className="text-white font-semibold">PK</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Pojok Kamera</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">Admin Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        {theme === "dark" ? <FiSun className="text-yellow-400" /> : <FiMoon />}
                    </button>
                </div>

                {/* Menu */}
                <nav className="flex flex-col space-y-2 mb-6">
                    {menuGroups.map((group) => (
                        <div key={group.title}>
                            <button
                                onClick={() => setOpenMenu(openMenu === group.title ? "" : group.title)}
                                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                            >
                                <div className="flex items-center space-x-3">
                                    {group.icon}
                                    <span>{group.title}</span>
                                </div>
                                <FiChevronDown
                                    className={`transition-transform ${openMenu === group.title ? "rotate-180" : ""}`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all ${openMenu === group.title ? "max-h-40" : "max-h-0"}`}
                            >
                                <div className="pl-8 mt-1 space-y-1">
                                    {group.items.map((item) => (
                                        <a
                                            key={item.name}
                                            href="#"
                                            onClick={() => {
                                                setActiveItem(item.name);
                                                item.handler();
                                            }}
                                            className={`block px-3 py-2 text-sm rounded ${activeItem === item.name
                                                ? "bg-blue-50 text-[#4B5CF6] dark:bg-gray-800"
                                                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                                }`}
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="flex-grow" />

                {/* User Info */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-center space-x-3 mb-4">
                        <img src={dummyUser.avatar} alt={dummyUser.name} className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{dummyUser.name}</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">{dummyUser.email}</p>
                        </div>
                    </div>
                    {userActions.map((action) => (
                        <button
                            key={action.name}
                            onClick={action.handler}
                            className="flex items-center space-x-2 w-full px-3 py-2 rounded text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            {action.icon}
                            <span>{action.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
