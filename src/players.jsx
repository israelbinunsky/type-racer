import React, { useReducer } from "react";

function usersReducer(state, action) {
  switch (action.type) {
    case "ADD_PLAYER":
      return [...state, { name: action.name, score: 0 }];

    case "UPDATE_SCORE":
      return state.map(player =>
        player.name === action.name
          ? { ...player, score: player.score + action.amount }
          : player
      );

    default:
      return state;
  }
}

export default usersReducer;

