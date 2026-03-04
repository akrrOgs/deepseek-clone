"use client";

import { assets } from "@/assets/assets";
import Messages from "@/components/Messages";
import PromptBox from "@/components/PromptBox";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";
import { useState } from "react";

const Home = () => {
  const [expand, setExpand] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <div className="flex h-screen">
        <Sidebar expand={expand} setExpand={setExpand} />
        <div className="flex-1 flex flex-col items-center justify-center px-4 pb-8 bg-[#292a2d] text-white relative">
          <div className="md:hidden absolute px-4 top-6 flex items-center justify-between w-full">
            <Image
              src={assets.menu_icon}
              alt="Icon"
              className="rotate-180"
              onClick={() => (expand ? setExpand(false) : setExpand(true))}
            />
            <Image src={assets.chat_icon} alt="Icon" className="opacity-70" />
          </div>

          {messages.length === 0 ? (
            <>
              <div className="flex items-center gap-3">
                <Image src={assets.logo_icon} alt="Logo" className="h-16" />
                <p className="text-2xl font-medium">Hi, Im&apos; Deepseek</p>
              </div>
              <p className="text-sm mt-2">How can I help you today</p>
            </>
          ) : (
            <div>
              <Messages role="user" content="What is next js" />
            </div>
          )}
          <PromptBox isLoading={isLoading} setIsLoading={setIsLoading} />
          <p className="text-xs absolute bottom-1 text-gray-500">
            AI Generated, fro refrence only
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
