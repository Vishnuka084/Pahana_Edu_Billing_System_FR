import Input from "../components/input/input.tsx";
import { FcPrivacy, FcReddit } from "react-icons/fc";
import { HiArrowNarrowRight } from "react-icons/hi";
import { useState } from "react";
import axios, { AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const elementById: HTMLElement = document.getElementById(
  "password"
) as HTMLElement;

function Login() {
  const [isVisible, setVisible] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  let navigate = useNavigate();

  const handleSetVisibleBtn = () => {
    if (isVisible) {
      elementById.setAttribute("type", "password");
      setVisible(false);
    } else {
      // @ts-ignore
      document.getElementById("password").setAttribute("type", "text");
      setVisible(true);
    }
  };

  const handleInput = (e: any, type: string): void => {
    switch (type) {
      case "username":
        setUsername(e.target.value);
        break;
      case "password":
        setPassword(e.target.value);
        break;
    }
  };

  const loginAction = () => {
    const headers = { "content-type": "application/json" };

    let data = {
      username: username,
      password: password,
    };

    axios
      .post("http://localhost:8080/PahanaEduBillingSystem_war_exploded/user", data, {
        headers: headers,
      })
      .then((res) => {
        // alert(res.data.message)

        console.log(res.data.data);
        console.log(res.data);
        // navigate("/rec/cart");
        navigate("/home");

        // addLoginRecode(res);
      })
      .catch((error) => {
        console.log(error.response.data);
        alert(error.response.data.massage);
      });
  };
  return (
    <>
      <section
        className={"min-h-screen bg-gray-100 flex items-center justify-center p-4"}
      >
        <div
          className={
            "w-full max-w-4xl bg-white rounded-2xl shadow-xl flex flex-col md:flex-row overflow-hidden"
          }
        >
          {/* Professional left column with a background image */}
          <div
            className={
              "hidden md:flex md:w-1/2 bg-cover bg-center bg-[url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] items-center justify-center p-10"
            }
          >
            <div className="bg-black bg-opacity-40 p-8 rounded-xl text-center">
              <h2 className="text-white text-3xl font-bold mb-2">
                Welcome to the Pahana Edu Online Billing System

              </h2>
              <p className="text-gray-200">
                Manage your billing efficiently and securely.
              </p>
            </div>
          </div>

          {/* Right column with the login form */}
          <div
            id={"login-form"}
            className={
              "w-full md:w-1/2 p-10 flex flex-col justify-center items-center"
            }
          >
            <div className={"mb-8 text-center"}>
              <div
              className={
                    "bg-[url(assets/images/logo/PahanaLogo.png)] w-64 h-48 bg-contain bg-no-repeat bg-center mx-auto mb-4"
                     }
              ></div>
              <h1 className={"text-3xl font-extrabold text-gray-800 mt-2"}>
                Sign In
              </h1>
              <p className={"text-sm text-gray-500 mt-2"}>
                Enter your details to access your account
              </p>
            </div>

            <div className={"w-full space-y-6"}>
              <Input
                id={"username"}
                value={username}
                type={"text"}
                label={"Username"}
                placeholder={"Enter username"}
                required={false}
                callBack={handleInput}
                borderRequired={true}
                icon={<FcReddit />}
                validate={true}
              />
              <Input
                id={"password"}
                value={password}
                type={"password"}
                label={"Password"}
                placeholder={"Enter password"}
                required={false}
                callBack={handleInput}
                icon={<FcPrivacy />}
                borderRequired={true}
                validate={true}
              />

              <div className={"flex items-center"}>
                <input
                  type={"checkbox"}
                  className={"mr-2 text-blue-600 focus:ring-blue-500"}
                  onClick={handleSetVisibleBtn}
                />
                <label className={"text-sm text-gray-600"}>
                  Show Password
                </label>
              </div>

              <button
                className={
                  "w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center"
                }
                onClick={loginAction}
              >
                Log in
                <span className={"ml-2"}>
                  <HiArrowNarrowRight />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
