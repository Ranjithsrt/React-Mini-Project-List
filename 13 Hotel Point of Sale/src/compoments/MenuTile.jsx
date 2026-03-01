import React from "react";

const MenuTile = ({ item,onUpdate }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all cursor-pointer group active:scale-95" onClick={() => onUpdate(item, 1)}>
      <div className="relative w-full h-40 overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
        />

        <div className="absolute top-2 right-2 px-2 py-1 bg-white/90 backdrop-blur  rounded-lg text-xs font-bold shadow-sm">
          <p className="font-semibold text-lg">$ {item.price}</p>
        </div>
      </div>

      <h3 className="mt-2 text-lg font-semibold truncate">{item.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{item.category}</p>
    </div>
  );
};

export default MenuTile;
