import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Header() {
  return (
    <>
      <h2>That la vai chuong</h2>
    </>
  )
}
function Mainconten(props) {
  return (
    <li>
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>{props.desc}</p>
    </li>
  )
}

function App() {
  const [count, setCount] = useState(10);
  function handleClick(selectedbutton) {
    alert(`${selectedbutton} bam chon`);
  };
  return (
    <>
      <h1>Day la tieu de</h1>
      <Header></Header>
      <ul>
        <Mainconten
          image="linh anh"
          desc="le van tuan"
          title='jsx'
        />
        <Mainconten
          image="linh anh"

          desc="le van bao"
          title='jsx'
        />
        <Mainconten
          image="linh anh"

          desc="le van luan"
          title='jsx'
        />
      </ul>

      <ul>
        <button onClick={handleClick}>nhan vao  day</button>
        <li><button>Dang nhap vao day</button></li>
      </ul>
      <Tabutton onselect={handleClick}>Dang nhap</Tabutton>
      <Tabutton onselect={() => { handleClick('jsx') }}>dang nhap chinh</Tabutton>
      <Tabutton onselect={() => { handleClick('com') }}>dang nhap chinh</Tabutton>
      <button onClick={() => setCount((count) => count + 1)}>{count}</button>
    </>

  )
}
function Tabutton(props) {
  return (
    <li><button onClick={props.onselect}>{props.children}</button></li>
  );
}
export default App
