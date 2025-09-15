const initialState = [];

function libraryReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_SONG':
      // Evita duplicados por ID
      if (state.find(song => song.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_SONG':
      return state.filter(song => song.id !== action.payload);
    default:
      return state;
  }
}

export default libraryReducer;
