import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar/sidebar.tsx";
import SidebarItem from "../components/sidebarItems/sidebarItem.tsx";
import {
  CiAlignBottom,
  CiGrid42,
  CiMicrochip,
  CiPenpot,
  CiShop,
} from "react-icons/ci";
import { Outlet } from "react-router-dom";
import Header from "../components/header/header.tsx";

function HomeView() {
  const [username, setUsername] = useState("Welcome!");
  const [email, setEmail] = useState("Hello! 🌟");
  const [proPic, setProPic] = useState("hhh");
  return (
    <>
      <section className={"min-h-screen bg-gray-100 grid grid-cols-[auto_1fr]"}>
        <aside className={"w-64 bg-blue-100 shadow-lg"}>
          <Sidebar
            email="admin@gmail.com"
            children={[
              <SidebarItem
                key={"3"}
                icon={<CiMicrochip size={30} />}
                text={"Items"}
                navigate={"item"}
              />,
              <SidebarItem
                key={"8"}
                icon={<CiAlignBottom size={30} />}
                text={"Customers"}
                navigate={"customer"}
              />,
              <SidebarItem
                key={"7"}
                icon={<CiShop size={30} />}
                text={"Place Order"}
                navigate={"cart"}
              />,
              <SidebarItem
                key={"8"}
                icon={<CiPenpot size={30} />}
                text={"Orders"}
                navigate={"order"}
              />,
            ]}
          />
        </aside>

        <main id={"main-content"} className={"flex flex-col"}>
          <Header
            username={`${username}`}
            email={`${email}`}
            proPic={`${proPic}`}
          
          />

          {/*------------------------------- Content here ----------------------------------*/}
          <section className={"p-6 flex-1 bg-[#F6F8FC]"}>
            <Outlet/>
          </section>
        </main>
      </section>
    </>
  );
}

export default HomeView;
