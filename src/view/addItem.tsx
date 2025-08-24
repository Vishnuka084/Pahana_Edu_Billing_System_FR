import { AiOutlineSwapRight } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
import Input from "../components/input/input.tsx";
import * as Validator from "../util/validator.ts";
import * as Msg from "../util/messages.ts";
import { CiRead } from "react-icons/ci";
import { EyeOff2Outline } from "@styled-icons/evaicons-outline/EyeOff2Outline";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Alert from "../components/alert/alert.tsx";

function AddItem() {
  let location = useLocation();
  let item = location?.state?.item;

  const [avatarImage, setAvetarImage] = useState(
    "../src/assets/images/icon/avator.png"
  );

  const [description, setDescription] = useState(item ? item.description : "");
  const [unitPrice, setUnitPrice] = useState(item ? item.unitPrice : "");
  const [qtyOnHand, setQtyOnHand] = useState(item ? item.qtyOnHand : "");

  const [descriptionValid, setDescriptionValid] = useState(true);
  const [unitPriceValid, setUnitPriceValid] = useState(true);
  const [qtyValid, setQtyValid] = useState(true);

  const [validateValues, setValidateValues] = useState(false);

  const [stateIsUpdate, setStateIsUpdate] = useState(false);

  const [btnText, setBtnText] = useState("Save Item");

  const [alertOpen, setAlertOpen] = useState<boolean>(false);
  const [alertType, setAlertType] = useState<string>("");
  const [alertMsg, setAlertMsg] = useState<string>("");

  let navigate = useNavigate();

  useEffect(() => {
    if (item) {
      setStateIsUpdate(true);
      setBtnText("Update Item");
    }
  }, []);

  const handleInput = (e: any, type: string): void => {
    switch (type) {
      case "description":
        setDescription(e.target.value);
        setDescriptionValid(Validator.descriptionValidator(e.target.value));
        break;
      case "unitPrice":
        setUnitPrice(e.target.value);
        setUnitPriceValid(Validator.floteNumberValidator(e.target.value));
        break;
      case "qtyOnHand":
        setQtyOnHand(e.target.value);
        setQtyValid(Validator.numberValidator(e.target.value));
        break;
    }
  };

  const cheackValues = () => {
    !Validator.descriptionValidator(description)
      ? setDescriptionValid(false)
      : !Validator.floteNumberValidator(unitPrice)
      ? setUnitPriceValid(false)
      : !Validator.numberValidator(qtyOnHand)
      ? setQtyValid(false)
      : setValidateValues(true);
    return;
  };

  const cheackValuesForUpdate = () => {
    !Validator.descriptionValidator(description)
      ? setDescriptionValid(false)
      : !Validator.floteNumberValidator(unitPrice)
      ? setUnitPriceValid(false)
      : !Validator.numberValidator(qtyOnHand)
      ? setQtyValid(false)
      : setValidateValues(true);
    return;
  };

  async function creatUser() {
    const config = {
      headers: {
        "content-type": "application/json",
      },
    };

    if (stateIsUpdate) {
      cheackValuesForUpdate();
      if (validateValues) {
        await updateUserAction(config);
      }
    } else {
      cheackValues();
      if (validateValues) {
        await createUserAction(config);
      }
    }
  }

  const createUserAction = async (config: any) => {
    const data = JSON.stringify({
      description: description,
      unitPrice: unitPrice,
      qtyOnHand: qtyOnHand,
    });

    await axios
      .post(
        "http://localhost:8080/PahanaEduBillingSystem_war_exploded/item",
        data,
        config
      )
      .then((response) => {
        alert(response.data);
        showAlert("success", "Create successfully 🌟");
        setTimeout(function () {
          navigate("/home/item");
        }, 1001);
      })
      .catch((error) => {
        // alert(error)
        console.log(error);
        showAlert("error", "");
      });
  };

  const updateUserAction = async (config: any) => {
    const data = JSON.stringify({
      itemCode: item.itemCode,
      description: description,
      unitPrice: unitPrice,
      qtyOnHand: qtyOnHand,
    });

    await axios
      .put(
        "http://localhost:8080/PahanaEduBillingSystem_war_exploded/item",
        data,
        config
      )
      .then((response) => {
        console.log(response.data.data);
        showAlert("success", "Update successfully 🌟");
        setTimeout(function () {
          navigate("/home/item");
        }, 1001);
        // window.location.reload();
      })
      .catch((error) => {
        showAlert("error", "");
        console.log(error);
      });
  };

  function showAlert(type: string, msg: string) {
    setAlertType(type);
    setAlertMsg(msg);
    setAlertOpen(true);
  }

  return (
    <section className={"bg-gray-50 w-full min-h-full flex flex-col p-6"}>
      <Alert
        open={alertOpen}
        type={alertType}
        message={alertMsg}
        onClose={() => setAlertOpen(false)}
      />

      <h1 className={"text-3xl font-bold w-full font-sans"}>
        Create a new item
      </h1>

      <div className={"pt-2 text-sm font-medium w-full flex flex-row items-center text-gray-500"}>
        <a className={"hover:text-gray-700 transition-colors"}>
          Home
        </a>
        <AiOutlineSwapRight className={"mx-2 text-gray-400"} />
        <a className={"hover:text-gray-700 transition-colors"}>
          Item
        </a>
        <AiOutlineSwapRight className={"mx-2 text-gray-400"} />
        <a className={"text-gray-800"}>New item</a>
      </div>

      <main
        className={
          "w-full flex-1 h-max gap-8 flex mt-8 flex-col lg:flex-row justify-between lg:items-start"
        }
      >
        {/*form container --------------------------------------------------------*/}
        <div
          className={
            "w-full lg:w-[65%] min-h-[500px] h-max bg-white " +
            "rounded-xl p-8 shadow-xl"
          }
        >
          <h2 className={"mb-6 border-b pb-2 font-semibold text-lg text-gray-800"}>
            Item Details
          </h2>

          <div className={"w-full flex flex-row flex-wrap gap-8"}>
            <div className={"flex-1 min-w-[300px]"}>
              <Input
                id={"description"}
                type={"text"}
                value={description}
                required={true}
                callBack={handleInput}
                label={"Description"}
                placeholder={"Description"}
                validate={descriptionValid}
                message={Msg.descriptionMsg}
                borderRequired={true}
              />
            </div>

            <div className={"flex-1 min-w-[300px]"}>
              <Input
                id={"unitPrice"}
                value={unitPrice}
                type={"number"}
                required={true}
                callBack={handleInput}
                label={"Unit Price"}
                placeholder={"Unit Price"}
                validate={unitPriceValid}
                message={Msg.floteNumberMsg}
                borderRequired={true}
              />
            </div>

            <div className={"flex-1 min-w-[300px]"}>
              <Input
                id={"qtyOnHand"}
                type={"number"}
                value={qtyOnHand}
                required={true}
                callBack={handleInput}
                label={"Qty On Hand"}
                placeholder={"Qty On Hand"}
                validate={qtyValid}
                message={Msg.numberMsg}
                borderRequired={true}
              />
            </div>
          </div>

          <div className={"w-full flex justify-end mt-6"}>
            <button
              className={
                "py-2 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              }
              onClick={creatUser}
            >
              {btnText}
            </button>
          </div>
        </div>
      </main>
    </section>
  );

}

export default AddItem;
