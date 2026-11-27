import { useState } from "react";
import Header from "@/components/header";
import FormCodeOTP from "@/components/FormCodeOTP";
import DockAvatar, { type AvatarState } from "@/components/DockAvatar";
import PinFavorites from "@components/Page_Index/PinFavorites";

const favorites_pin =  [
    {
      "roomId": "ABCD",
      "name": "Sala de Trabajo",
      "addedAt": "2026-11-26T20:15:00.000Z"
    },
        {
      "roomId": "1234",
      "name": "Fisca",
      "addedAt": "2026-11-26T20:15:00.000Z"
    },
        {
      "roomId": "TEST",
      "name": "Ing",
      "addedAt": "2026-11-26T20:15:00.000Z"
    },
        {
      "roomId": "EDU1",
      "name": "Universidad",
      "addedAt": "2026-11-26T20:15:00.000Z"
    },
  ]

function App() {
  const [avatarState, setAvatarState] = useState<AvatarState>("watching-text");

  const handleSubmitStart = () => {
    setAvatarState("watching-url");
  };

  return (
    <div className="fixed inset-0 w-full h-dvh flex flex-col items-center overflow-hidden touch-none  bg-[url('/bg-gradient.png')] bg-cover bg-center">
      <Header />

      <main className="relative pt-20 px-4 w-full flex-1">
        <PinFavorites favorites={favorites_pin}/>
      </main>
    </div>
  );
}

export default App;
