import { BiCaretLeft, BiDotsVerticalRounded } from "react-icons/bi";
import React, { useContext, useEffect, useState } from "react";
import SidebarContext from "../../context/contexts";
import Cookies from "js-cookie";
import * as DateUtil from "../../util/DataUtil.ts";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Model from "../model/model.tsx";
import { IoLogOut } from "react-icons/io5";

interface Props {
  children: React.ReactNode;
  email: string;
}

function Sidebar(props: Props) {
  const expanded = useContext(SidebarContext);
  const [expandedSide, setExpandedSide] = useState(true);

  let navigate = useNavigate();

  const [open, setOpen] = useState(false);

  useEffect(
    () => {
      setExpandedSide(expanded);
    },
    [expanded]
  );

  const logOutAction = () => {
    const headers = { "content-type": "application/json" };

    let data = {
      id: Cookies.get("login_id"),
      logOutDate: DateUtil.getFullDateNow(),
    };

    axios
      .put("http://localhost:8080/PahanaEduBillingSystem_war_exploded/login/update", data, { headers: headers })
      .then(response => {
        navigate("/");
      })
      .catch(error => {
        alert("User not logout");
        console.log(error);
      });
  };
  return (
    <aside className={"h-screen w-max fixed top-0 left-0 z-50"}>
      <nav className={"h-full flex flex-col border-r shadow-xl bg-white"}>
        <div
          className={`h-[8.3%] p-4 pb-2 flex justify-between items-center ${expanded
            ? "w-full"
            : "w-max"}`}
        >
          <img
            src={"../src/assets/images/logo/PahanaLogo.png"}
            className={`overflow-hidden transition-all ${expanded
              ? "w-[150px]"
              : "w-0"}`}
            alt={"Pahana Edu Logo"}
          />
          <button
            onClick={() => setExpandedSide(value => !value)}
            className={
              "p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            }
          >
            {!expanded
              ? <img
                  src={"../src/assets/images/logo/PahanaLogo.png"}
                  width={35}
                  height={24.9}
                  alt={"Expand"}
                />
              : <BiCaretLeft />}
          </button>
        </div>

        {/*---------------------------------------------------*/}

        <SidebarContext.Provider value={expandedSide}>
          <ul className={"flex-1 px-3 py-4 space-y-2"}>
            {props.children}
          </ul>
        </SidebarContext.Provider>

        {/*---------------------------------------------------*/}

        <Model
          open={open}
          title={"Confirm Logout"}
          des={"Do you want to log out from the application?"}
          icon={<IoLogOut size={40} className={"text-red-300"} />}
          onClose={() => setOpen(false)}
        >

          <button
              key="1"
              onClick={() => logOutAction()}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            Logout
          </button>

          <button
            key={"2"}
            className="btn btn-light w-full"
            onClick={() => setOpen(false)}
          >
            Cancel
          </button>
        </Model>

        <div
          className={`border-t flex p-3 hover:cursor-pointer hover:bg-gray-100 transition-colors group`}
          onClick={() => setOpen(true)}
        >
          <div
            className={
              "w-10 h-10 bg-red-50 flex items-center justify-center rounded-xl group-hover:bg-red-100 transition-colors"
            }
          >
            <img
              src="../../../src/assets/images/icon/log_out.png"
              alt="Log Out Icon"
              title="Log out"
              className="w-5 h-5"
            />
          </div>

          <div
            className={`flex justify-between items-center ml-3 
                overflow-hidden transition-all ${expanded
                  ? "w-[158px] ml-3"
                  : "w-0"}`}
          >
            <div className="leading-4 font-Euclid">
              <h4 className="font-semibold text-gray-800">Log Out</h4>
              <span className="text-xs text-gray-500">
                {props.email}
              </span>
            </div>
            <BiDotsVerticalRounded
              size={20}
              className={"hover:cursor-pointer text-gray-500"}
            />
          </div>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
