import React, { useState } from "react";
import { Folder, Folders, Network } from "lucide-react";
import { Button } from "@components/ui/button";

type fav = {
  name: string;
  roomId: string;
  addedAt: string;
};

function PinFavorites({ favorites }: { favorites: fav[] }) {
  const [toggleViewFav, setToggleViewFav] = useState("folders");

  const handleClick = () => {
    setToggleViewFav((prev) => (prev === "rooms" ? "folders" : "rooms"));
  };

  return (
    <section>
      <ul className="grid grid-cols-4 gap-2">
        {favorites.slice(0, 8).map((fav, index) => {
          return (
            <li
              key={index}
              className="flex flex-col items-center justify-center bg-amber-200/50 rounded-md w-21 h-20"
            >
              <Folder className="fill-amber-400 stroke-amber-600" />
              <span className="text-sm font-semibold text-black">
                {fav ? fav.name.slice(0, 10) : index}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-end w-full mt-2">
        <Button size={"lg"} onClick={handleClick}>
          {toggleViewFav === "folders" ? <Folders /> : <Network />}
        </Button>
      </div>
    </section>
  );
}

export default PinFavorites;
