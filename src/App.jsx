import {createContext,useReducer,useContext} from "react"

const AuthContext=createContext()

const initialState={
  isLoggedIn:false,
  user:null
}

function reducer(state,action){

  switch(action.type){

    case "LOGIN":
      return {
        isLoggedIn:true,
        user:{name:action.payload}
      }

    case "LOGOUT":
      return {
        isLoggedIn:false,
        user:null
      }

  }

}

function Navbar(){

  const {state}=useContext(AuthContext)

  return(
    <div>

      {state.isLoggedIn ?
        <h3>Welcome {state.user.name}</h3>
        :
        <h3>Please Login</h3>
      }

    </div>
  )
}

function Login(){

  const {state,dispatch}=useContext(AuthContext)

  if(state.isLoggedIn) return null

  return(
    <button
      onClick={()=>dispatch({type:"LOGIN",payload:"MGXALIEN"})}
    >
      Login
    </button>
  )
}

function Dashboard(){

  const {state,dispatch}=useContext(AuthContext)

  if(!state.isLoggedIn) return null

  return(
    <div>

      <h2>Dashboard</h2>

      <button
        onClick={()=>dispatch({type:"LOGOUT"})}
      >
        Logout
      </button>

    </div>
  )
}

function App(){

  const [state,dispatch]=useReducer(reducer,initialState)

  return(

    <AuthContext.Provider value={{state,dispatch}}>

      <Navbar/>

      <Login/>

      <Dashboard/>

    </AuthContext.Provider>

  )
}

export default App