import { CiCirclePlus, CiEdit, CiTrash } from "react-icons/ci";
import Alert from "../components/alert/alert.tsx";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";
import Input from "../components/input/input.tsx";
import Model from "../components/model/model.tsx";
import { CiSearch } from "react-icons/ci";

interface ItemData {
  itemCode: string;
  description: string;
  unitPrice: number;
  qtyOnHand: number;
}

function ItemView() {
  const [dataArray, setDataArray] = useState<ItemData[]>([]);

  const [alertOpen, setAlertOpen] = useState<boolean>(false);
  const [alertType, setAlertType] = useState<string>("");
  const [alertMsg, setAlertMsg] = useState<string>("");

  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState("");

  const [searchText, setSearchText] = useState("");

  let navigate = useNavigate();

  useEffect(() => {
    getAllItem();
  }, []);

  function getAllItem() {
    const config = {
      headers: {
        "content-type": "application/json",
      },
    };

    axios
      .get(
        `http://localhost:8080/PahanaEduBillingSystem_war_exploded/item`,
        config
      )
      .then(response => {
        console.log(response.data.data);

        setDataArray(response.data.data);
      })
      .catch(error => {
        alert(error);
      });
  }

  // Delete item ------------------------------------------------------------------------------------------------
  function clickDeleteBtn(id: string) {
    setDeleteId(id);
    setOpen(true);
  }

  async function handleDeleteItem() {
    const config = {
      headers: {
        "content-type": "application/json",
      },
    };

    await axios
      .delete(
        `http://localhost:8080/PahanaEduBillingSystem_war_exploded/item?code=${deleteId}`,
        config
      )
      .then(response => {
        alert(response.data.message);
        console.log(response.data);
        showAlert("success", response.data.message);
      })
      .catch(error => {
        alert(error);
        console.log(error);
        showAlert("error", "Something went wrong!");
      });
    setOpen(false);
    setDeleteId("");
    getAllItem();
  }

  function showAlert(type: string, msg: string) {
    setAlertType(type);
    setAlertMsg(msg);
    //Open alert
    setAlertOpen(true);
  }

  function handleInput(e: any, name: string) {
    let search = e.target.value;
    console.log(name + " : " + search);
    setSearchText(e.target.value);
  }

  return (
    <section
      className={
        "w-full min-h-screen bg-gray-50 p-6 flex flex-col items-center"
      }
    >
      {/*///////////////////// set alert model ///////////////////*/}
      <Alert
        open={alertOpen}
        type={alertType}
        message={alertMsg}
        onClose={() => setAlertOpen(false)}
      />

      {/*///////////////////// set pop up model ///////////////////*/}
      <Model open={open} onClose={() => setOpen(false)}>
        <button
          key={"1"}
          className="btn btn-danger w-full"
          onClick={() => handleDeleteItem()}
        >
          Delete
        </button>
        <button
          key={"2"}
          className="btn btn-light w-full"
          onClick={() => setOpen(false)}
        >
          Cancel
        </button>
      </Model>

      <div className={"w-full bg-white rounded-xl shadow-xl p-8 flex flex-col"}>
        <div className={"flex justify-between items-center mb-6"}>
          <h1 className={"font-sans text-2xl font-bold text-gray-800"}>
            Manage Items
          </h1>
          <button
            onClick={() => navigate("/home/add-item")}
            className={`py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold
                         flex items-center rounded-lg transition-colors`}
          >
            <CiCirclePlus size={20} className={"mr-2"} />
            <span>Add Item</span>
          </button>
        </div>

        {/*///////////////// Page Option /////////////////////////*/}
        <div className={"w-full flex justify-end items-center mb-6"}>
          {/*//////////////  Search Box ///////////////////////*/}
          <div
            className={
              "w-full sm:w-80 h-10 border border-gray-300 rounded-lg overflow-hidden " +
              "flex items-center focus-within:ring-2 focus-within:ring-blue-500 transition-shadow"
            }
          >
            <div className={"flex-1"}>
              <Input
                id={"search"}
                value={searchText}
                type={"text"}
                placeholder={"Search item code here..."}
                required={false}
                callBack={handleInput}
                validate={true}
                borderRequired={false}
              />
            </div>

            <div
              className={
                "h-full w-10 flex items-center justify-center bg-gray-50 border-l border-gray-300"
              }
            >
              <CiSearch size={20} className={"text-gray-500"} />
            </div>
          </div>
        </div>

        {/*//Table container --------------------------------------------------------------------------------*/}
        <div className={"w-full overflow-x-auto"}>
          <table
            id={"userTable"}
            className={
              "w-full font-sans text-sm rounded-lg bg-white border-collapse"
            }
          >
            <thead className={"w-full bg-gray-100 sticky top-0"}>
              <tr className={"text-left text-gray-600"}>
                <th className={"py-3 px-4 uppercase font-semibold"}>Code</th>
                <th className={"py-3 px-4 uppercase font-semibold"}>
                  Description
                </th>
                <th className={"py-3 px-4 uppercase font-semibold"}>Price</th>
                <th className={"py-3 px-4 uppercase font-semibold"}>Qty</th>
                <th className={"py-3 px-4 uppercase font-semibold text-center"}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {dataArray.map((value, index) => {
                return (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${value.qtyOnHand ===
                    0
                      ? "bg-red-50"
                      : "bg-white"}`}
                  >
                    <td className={"py-4 px-4 font-medium"}>
                      {value.itemCode}
                    </td>
                    <td className={"py-4 px-4 font-medium"}>
                      {value.description}
                    </td>
                    <td className={"py-4 px-4 font-medium"}>
                      {value.unitPrice}
                    </td>
                    <td
                      className={`py-4 px-4 font-medium ${value.qtyOnHand === 0
                        ? "text-red-600"
                        : "text-black"}`}
                    >
                      {value.qtyOnHand}
                    </td>
                    <td className={"py-4 px-4 text-center"}>
                      <button
                        onClick={() =>
                          navigate("/home/add-item", {
                            state: { item: value },
                          })}
                        className={
                          "py-1 px-3 border border-gray-300 rounded-md text-gray-600 " +
                          "hover:border-blue-500 hover:text-blue-500 transition-colors mr-2"
                        }
                      >
                        <CiEdit size={18} />
                      </button>
                      <button
                        className={
                          "py-1 px-3 border border-gray-300 rounded-md text-red-600 " +
                          "hover:border-red-600 hover:bg-red-50 transition-colors"
                        }
                        onClick={() => clickDeleteBtn(value.itemCode)}
                      >
                        <CiTrash size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default ItemView;
