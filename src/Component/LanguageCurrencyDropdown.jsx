import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function LanguageCurrencyDropdown() {
    const [languageOpen, setLanguageOpen] = useState(false);
    const [currencyOpen, setCurrencyOpen] = useState(false);

    const [selectedLanguage, setSelectedLanguage] = useState("English");
    const [selectedCurrency, setSelectedCurrency] = useState("AUD $");

    const languages = [
        { name: "English", flag: "https://flagcdn.com/w20/gb.png" },
        { name: "العربية", flag: "https://flagcdn.com/w20/ar.png" },
        { name: "Deutsch", flag: "https://flagcdn.com/w20/de.png" },
        { name: "Español", flag: "https://flagcdn.com/w20/es.png" },
    ];

    const currencies = [
        { name: "AUD $", flag: "https://flagcdn.com/w20/au.png" },
        { name: "CAD $", flag: "https://flagcdn.com/w20/ca.png" },
        { name: "USD $", flag: "https://flagcdn.com/w20/us.png" },
    ];

    return (
        <div className="flex items-center gap-4 relative">
            
            <div className="relative">
                <button
                    onClick={() => {
                        setLanguageOpen(!languageOpen);
                        setCurrencyOpen(false);
                    }}
                    className="flex items-center gap-2 border rounded-full px-3 py-1 bg-white text-black shadow-sm hover:shadow-md transition"
                >
                    <img
                        src={languages.find((l) => l.name === selectedLanguage)?.flag}
                        alt="flag"
                        className="w-5 h-5 rounded-full"
                    />
                    <span className="text-sm">{selectedLanguage}</span>
                    <FaChevronDown className="text-xs" />
                </button>

                {/* Dropdown Menu */}
                {languageOpen && (
                    <div className="absolute left-0 mt-2 w-40 bg-white text-black border rounded-md shadow-lg z-10">
                        {languages.map((lang) => (
                            <div
                                key={lang.name}
                                onClick={() => {
                                    setSelectedLanguage(lang.name);
                                    setLanguageOpen(false);
                                }}
                                className="flex items-center  gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
                            >
                                <img
                                    src={lang.flag}
                                    alt={lang.name}
                                    className="w-5 h-5 cursor-pointer rounded-full"
                                />
                                <span className="text-sm ">{lang.name}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Currency Dropdown */}
            <div className="relative">
                <button
                    onClick={() => {
                        setCurrencyOpen(!currencyOpen);
                        setLanguageOpen(false);
                    }}
                    className="flex items-center gap-2 border rounded-full px-3 py-1 bg-white text-black shadow-sm hover:shadow-md transition"
                >
                    <img
                        src={currencies.find((c) => c.name === selectedCurrency)?.flag}
                        alt="flag"
                        className="w-5 h-5 rounded-full"
                    />
                    <span className="text-sm">{selectedCurrency}</span>
                    <FaChevronDown className="text-xs" />
                </button>

                {/* Dropdown Menu */}
                {currencyOpen && (
                    <div className="absolute left-0 mt-2 w-32 bg-white text-black border rounded-md shadow-lg z-10">
                        {currencies.map((cur) => (
                            <div
                                key={cur.name}
                                onClick={() => {
                                    setSelectedCurrency(cur.name);
                                    setCurrencyOpen(false);
                                }}
                                className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
                            >
                                <img
                                    src={cur.flag}
                                    alt={cur.name}
                                    className="w-5 h-5 rounded-full"
                                />
                                <span className="text-sm">{cur.name}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
