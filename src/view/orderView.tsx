import React, { useEffect, useRef, useState } from "react";
import Input from "../components/input/input.tsx";
import { CiSearch, CiTrash } from "react-icons/ci";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import axios from "axios";
import Cookies from "js-cookie";
import Model from "../components/model/model.tsx";
import Alert from "../components/alert/alert.tsx";
import ItemPopUp from "../components/ItemPopUp/ItemPopUp.tsx";

export interface OrderDetailsInterface {
    itemId: string;
    qty: number;
    unitPrice: number;
    amount: number;
    pic: string;
}

export interface OrderInterface {
    orderId: string;
    orderDate: string;
    totalQty: number;
    total: number;
    customerId: string;
}

const OrderView: React.FC = () => {
    const [dataArray, setDataArray] = useState<OrderInterface[]>([]);
    const [searchText, setSearchText] = useState("");
    const [pageNumber, setPageNumber] = useState(1);
    const [recodeCount, setRecodeCount] = useState(10);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalRecodes, setTotalRecodes] = useState<number>(0);
    const [nextBtn, setNextBtn] = useState<boolean>(false);
    const [backBtn, setBackBtn] = useState(true);
    const inputRef = useRef<HTMLInputElement>(null);

    const [open, setOpen] = useState(false);
    const [deleteId, setDeleteId] = useState("");

    const [alertOpen, setAlertOpen] = useState<boolean>(false);
    const [alertType, setAlertType] = useState<string>("");
    const [alertMsg, setAlertMsg] = useState<string>("");

    const [openItemPopUp, setOpenItemPopUp] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState("");
    const [itemList, setItemList] = useState<OrderDetailsInterface[]>([]);

    useEffect(() => {
        if (pageNumber === totalPages) setNextBtn(true);
        else setNextBtn(false);

        if (pageNumber !== 1) setBackBtn(false);
        else setBackBtn(true);

        if (inputRef.current) inputRef.current.value = pageNumber.toString();
    }, [pageNumber, recodeCount, totalPages]);

    useEffect(() => {
        if (searchText.length <= 0) getAllRecodes();
        else getSearchItem();
    }, [searchText]);

    const handleInput = (e: any) => setSearchText(e.target.value);

    const getSearchItem = async () => {
        try {
            const config = { headers: { Authorization: Cookies.get("tk") } };
            const response = await axios.get(
                `http://localhost:9000/order/get/order/${searchText}?size=${recodeCount}&page=${pageNumber}`,
                config
            );
            setDataArray(response.data.data);
            setTotalPages(response.data.totalPages);
            setTotalRecodes(response.data.totalRecodes);
        } catch (error) {
            console.log(error);
        }
    };

    const getAllRecodes = async () => {
        try {
            const config = { headers: { "content-type": "application/json" } };
            const response = await axios.get(
                `http://localhost:8080/PahanaEduBillingSystem_war_exploded/order`,
                config
            );
            setDataArray(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const clickDeleteBtn = (id: string) => {
        setDeleteId(id);
        setOpen(true);
    };

    const handleDeleteItem = async () => {
        try {
            const config = { headers: { "content-type": "application/json" } };
            const response = await axios.delete(
                `http://localhost:8080/PahanaEduBillingSystem_war_exploded/order?code=${deleteId}`,
                config
            );
            showAlert("success", response.data.message);
            getAllRecodes();
        } catch (error: any) {
            console.log(error?.response?.data);
            showAlert("error", "Order not deleted!");
        }
        setOpen(false);
        setDeleteId("");
    };

    const showAlert = (type: string, msg: string) => {
        setAlertType(type);
        setAlertMsg(msg);
        setAlertOpen(true);
    };

    const filteredData = dataArray.filter((order) => {
        if (!searchText.trim()) return true;
        return (
            order.orderId.toLowerCase().includes(searchText.toLowerCase()) ||
            order.customerId.toLowerCase().includes(searchText.toLowerCase())
        );
    });

    return (
        <section className="w-full min-h-[100%] bg-gray-50 flex flex-col items-center p-4 rounded-md">

            {/* Alert & Modals */}
            <Model open={open} onClose={() => setOpen(false)}>
                <button
                    className="btn btn-danger w-full"
                    onClick={handleDeleteItem}
                >
                    Delete
                </button>
                <button
                    className="btn btn-light w-full"
                    onClick={() => setOpen(false)}
                >
                    Cancel
                </button>
            </Model>

            <Alert
                open={alertOpen}
                type={alertType}
                message={alertMsg}
                onClose={() => setAlertOpen(false)}
            />

            <ItemPopUp
                open={openItemPopUp}
                onClose={() => setOpenItemPopUp(false)}
                orderId={selectedOrderId}
                itemList={itemList}
            />

            {/* Page Title */}
            <div className="w-full mb-4">
                <h2 className="text-2xl font-semibold text-gray-800 font-Euclid">
                    Manage Orders
                </h2>
            </div>

            {/* Search Box */}
            <div className="w-full max-w-4xl flex items-center mb-4">
                <div className="flex w-full bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">
                    <Input
                        id="search"
                        value={searchText}
                        type="text"
                        placeholder="Search order id / customer id..."
                        required={false}
                        callBack={handleInput}
                        validate={true}
                        borderRequired={false}
                    />
                    <div className="flex items-center justify-center px-3 border-l border-gray-300 text-gray-500">
                        <CiSearch size={22} />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="w-full max-w-6xl bg-white shadow-lg rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-blue-100">
                    <tr>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                            Order ID
                        </th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                            Order Date
                        </th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                            Total Amount (Rs.)
                        </th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                            Customer ID
                        </th>
                        <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                            Action
                        </th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.map((order, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition">
                            <td className="px-4 py-2 text-sm text-gray-700">{order.orderId}</td>
                            <td className="px-4 py-2 text-sm text-gray-700">{order.orderDate}</td>
                            <td className="px-4 py-2 text-sm text-gray-700">{order.total}</td>
                            <td className="px-4 py-2 text-sm text-gray-700">{order.customerId}</td>
                            <td className="px-4 py-2 text-center">
                                <button
                                    className="p-1 rounded-md border border-red-600 text-red-600 hover:bg-red-50 transition"
                                    onClick={() => clickDeleteBtn(order.orderId)}
                                >
                                    <CiTrash size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="flex items-center justify-between p-3 bg-gray-50 border-t border-gray-200 rounded-b-lg">
                    <div className="flex items-center space-x-2">
                        <label>Show</label>
                        <select
                            className="border border-gray-300 rounded px-2 py-1"
                            onChange={(e) => setRecodeCount(Number(e.target.value))}
                            value={recodeCount}
                        >
                            {[10, 20, 30, 50, 100].map((num) => (
                                <option key={num} value={num}>
                                    {num}
                                </option>
                            ))}
                        </select>
                        <span>
              from <strong>{totalRecodes}</strong> records
            </span>
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            className={`p-2 rounded-full border hover:bg-gray-200 ${
                                backBtn ? "cursor-not-allowed opacity-40" : ""
                            }`}
                            onClick={() => setPageNumber((v) => v - 1)}
                            disabled={backBtn}
                        >
                            <IoIosArrowBack />
                        </button>
                        <input
                            ref={inputRef}
                            type="text"
                            className="w-10 text-center border rounded px-1 py-1"
                        />
                        <button
                            className={`p-2 rounded-full border hover:bg-gray-200 ${
                                nextBtn ? "cursor-not-allowed opacity-40" : ""
                            }`}
                            onClick={() => setPageNumber((v) => v + 1)}
                            disabled={nextBtn}
                        >
                            <IoIosArrowForward />
                        </button>
                    </div>

                    <div>
                        Showing <strong>{pageNumber}</strong> of <strong>{totalPages}</strong>{" "}
                        results
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OrderView;


