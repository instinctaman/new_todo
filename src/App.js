import logo from './logo.svg';
import './App.css';
import Header from './myComponents/Header1'
import Todos from './myComponents/Todos';
import Footer from './myComponents/Footer'

function App() {
  let todos =[
    {
      sno:1,
      title:"go to the market",
      desc:"sher"
    },
    {
      sno:2,
      title:"go to the marketf",
      desc:"chita"
    }
  ]
  return (
    <>
      <Header title="sher" searchBar={true}/>
      <Todos todos={todos}/>
      <Footer/>
    </>
  );
}

export default App;
