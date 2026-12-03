import {useSelector,useDispatch} from "react-redux"
import { increament,decreament,reset } from "./counterSlice"


function App(){
  const count =useSelector((state) => state.counter)
  const dispatch =useDispatch()

  return(
    <>
    <h1>counter</h1>

    <h1>{count}</h1>

    <button onClick={()=> dispatch(increament())}>+</button>
    <button onClick={()=> dispatch(decreament())}>-</button>
    <button onClick={() => dispatch(reset())}>reset</button>
    </>
  )
}

export default App