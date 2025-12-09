import React from "react";
import { RiDeleteBinLine } from "react-icons/ri";

const Carttable = () => {
    const products = [
        {
            id: 1,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_f89b722a-1739-4b59-9ff9-fbc612c7ab3b.png?v=1700112789",
            details: {
                title: "Rihanna",
                name: "Greenley Eau De Parfum",
                weight: "50ml, 75ml",
            },
            cartBtn: "Add To Cart"
        },
        {
            id: 2,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce.png?v=1700113122",
            details: {
                title: "Rihanna",
                name: "Pegasus Eau De Parfum",
                weight: "60ml / white, 60ml / Black, 50ml / white, 50ml / Black",
            },
            cartBtn: "Add To Cart"
        },
    ];

    return (
        <div className="overflow-x-auto mt-10">
            <table className="w-[90%] mx-auto border-collapse">
                <thead className="">
                    <tr className="bg-gray-200 rounded-lg">
                        <th className="px-6 py-3 text-left font-semibold rounded-l-lg">
                            Product
                        </th>
                        <th className="px-6 py-3 text-left font-semibold">Details</th>
                        <th className="px-6 py-3 text-center font-semibold">Cart Button</th>
                        <th className="px-6 py-3 text-center font-semibold rounded-r-lg">
                            Delete
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((item) => (
                        <tr key={item.id} className="border-b border-gray-300">
                            <td className="px-6 py-3">
                                <img className=" rounded-2xl bg-gray-100 w-50" src={item.img} alt="" />
                            </td>
                            <td className="px-6 py-3 flex flex-col pt-15">
                                <span>{item.details.title}</span>
                                <span className="font-bold text-2xl py-3">{item.details.name}</span>
                                <span>{item.details.weight}</span>

                            </td>
                            <td className="px-6 py-3 text-center">
                                <button className="bg-black text-white px-3 py-2 rounded-3xl hover:bg-white hover:text-black hover:border cursor-pointer text-sm font-bold">
                                    {item.cartBtn}
                                </button>
                            </td>
                            <td className="px-6 py-3 text-center">
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="text-red-600 hover:text-red-800 transition"
                                >
                                    <RiDeleteBinLine className="text-2xl cursor-pointer" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Carttable;
