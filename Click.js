
import Couter from "./Counter";
  
  function Click() {
      const{count,add,sub}=Couter()

  return (
  <div>


      <h1>Count {count}</h1>
      <button onClick={add}>Inc</button>
      <button onClick={sub}>Dec</button>
  </div> );
  }
