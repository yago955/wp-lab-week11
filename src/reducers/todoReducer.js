export const todoReducer = (state, action) => {
    switch (action.type) {
      case 'ADD_TODO':
        return {
          ...state,
          todos: [
            ...state.todos,
            {
              id: Date.now(),
              text: action.payload,
              completed: false,
              createdAt: new Date().toISOString()
            }
          ]
        };
      
      case 'TOGGLE_TODO':
        return {
          ...state,
          todos: state.todos.map(todo =>
            todo.id === action.payload
              ? { ...todo, completed: !todo.completed }
              : todo
          )
        };
      
      case 'DELETE_TODO':
        return {
          ...state,
          todos: state.todos.filter(todo => todo.id !== action.payload)
        };
      
      case 'EDIT_TODO':
        return {
          ...state,
          todos: state.todos.map(todo =>
            todo.id === action.payload.id
              ? { ...todo, text: action.payload.text }
              : todo
          )
        };
      
      case 'FILTER_TODOS':
        return {
          ...state,
          filter: action.payload
        };
      
      default:
        return state;
    }
  };
  
  export const initialState = {
    todos: [
      { id: 1, text: 'Welcome to Luxe Tasks ✨', completed: false, createdAt: new Date().toISOString() },
      { id: 2, text: 'Try the dark mode toggle', completed: false, createdAt: new Date().toISOString() },
      { id: 3, text: 'Explore the About page', completed: false, createdAt: new Date().toISOString() }
    ],
    filter: 'all' // all, active, completed
  };