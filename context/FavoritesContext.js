// context/FavoritesContext.js

import { createContext, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
//week 5 
    const toggleFavorite = (event) => {
        let isFavorite = false;
        for (const fav of favorites) {
        if (fav.id === event.id) {
            isFavorite = true;
            break;
        }
        }
    
        if (isFavorite) {
        const updatedFavorites = favorites.filter((e) => e.id !== event.id);
        setFavorites(updatedFavorites);
        } else {
        const updatedFavorites = [...favorites, event];
        setFavorites(updatedFavorites);
        }
    };
  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        setFavorites,
        toggleFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
