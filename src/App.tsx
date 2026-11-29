import { useState } from "react";
import Header from "@/components/header";
import FormCodeOTP from "@/components/FormCodeOTP";
import DockAvatar, { type AvatarState } from "@/components/DockAvatar";
import RecentlyDownFile from "@components/Page_Index/RecentlyDownFile";
import PinFavorites from "@components/Page_Index/PinFavorites";

type fav = {
  name: string;
  roomId: string;
  addedAt: string;
};

// {file.formattedSize ||
// (file.size ? `${(file.size / 1024).toFixed(1)} KB` : "—")}

type recently_downloaded_files = {
  fileName: string;
  fileUrl: string;
  formattedSize: string;
  size: number;
  roomId: string;
  downloadedAt: string;
};

const favorites_pin: fav[] = [
  {
    roomId: "ABCD",
    name: "Trabaj",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "1234",
    name: "Fisca",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "TEST",
    name: "Ing",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "EDU1",
    name: "Test4",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "ABCD",
    name: "Trabaj",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "1234",
    name: "Fisca",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "TEST",
    name: "Ing",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
  {
    roomId: "EDU1",
    name: "Universida",
    addedAt: "2026-11-26T20:15:00.000Z",
  },
];

const recently_downloaded: recently_downloaded_files[] = [
  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },  {
    fileName: "presupuesto.pdf",
    fileUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
    formattedSize: "15 mb",
    size: 1800,
    roomId: "ABCD",
    downloadedAt: "2026-11-26T20:20:00.000Z",
  },
];

function App() {
  const [avatarState, setAvatarState] = useState<AvatarState>("watching-text");

  const handleSubmitStart = () => {
    setAvatarState("watching-url");
  };

  return (
    <div className="fixed inset-0 w-full h-dvh flex flex-col items-center overflow-hidden touch-none  bg-[url('/bg-gradient.png')] bg-cover bg-center">
      <Header />

      <main className="relative pt-20 px-4 w-full flex-1">
        <PinFavorites favorites={favorites_pin} />
        <article>
          <RecentlyDownFile recently_downloaded={recently_downloaded} />
        </article>
      </main>
    </div>
  );
}

export default App;
