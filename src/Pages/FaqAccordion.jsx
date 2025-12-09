import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const FaqAccordion = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
        { question: "How to setup a page with custom fields?", answer: "By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made." },
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-6xl mx-auto py-12 px-6">
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="border border-gray-200 rounded-xl overflow-hidden bg-white"
                    >
                        <button
                            className="w-full flex justify-between cursor-pointer items-center text-left p-4 font-medium hover:bg-gray-50"
                            onClick={() => toggleFAQ(index)}
                        >
                            {faq.question}
                            <IoIosArrowDown
                                className={`transition-transform cursor-pointer duration-300 ${openIndex === index ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                        {openIndex === index && (
                            <div className="px-4 pb-4 text-black text-sm border-t border-gray-100">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FaqAccordion;
