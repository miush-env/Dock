import React from "react";

type fav = {
  name: string,
  roomId: string,
  addedAt: Date
}

function PinFavorites({ favorites }: { favorites: fav[] }) {
  return (
    <ul className="grid grid-cols-4 grid-rows-2 gap-2">
      {favorites.map((_, index) => {
        const fav = favorites[index];

        return (
          <li key={index} className="block bg-gray-300 rounded-md p-3">
            {fav ? fav.name : index}
          </li>
        );
      })}
    </ul>
  );
}

export default PinFavorites;
