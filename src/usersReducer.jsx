const usersReducer = (state, action) => {
  switch (action.type) {
    case "ADD_USER":
      return [...state, { name: action.name, score: 0 }];

    case "UPDATE_SCORE":
      return state.map(user =>
        user.name === action.name
          ? { ...user, score: action.score }
          : user
      );

    default:
      return state;
  }
}

export default usersReducer;

