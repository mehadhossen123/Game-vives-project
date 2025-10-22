import React, { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";
import PopularCard from "./PopularCard";

const PopularGames = () => {
  const { game } = useContext(AuthContext);

  
  const topGame = Array.isArray(game) ? game.slice(0, 3) : [];

  
  if (topGame.length === 0) return <p>Loading games...</p>;

  return (
    <>
      <p className="text-2xl text-center mt-5 font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
        Check out the top trending games right now!
      </p>
      <PopularCard data={topGame} />;
    </>
  );
};

export default PopularGames;
