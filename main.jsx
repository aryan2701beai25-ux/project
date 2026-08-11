// const h1=document.createElement("h1");
// h1.innerText="A heading tag";
// h1.align="center";
// document.querySelector("body").append(h1);
//properties go in the form object
//react properties props
//append function doesn't work
//element get kept in root in index.html
// import React from 'react';
// import {createRoot} from 'react-dom/client';
// import Navbar from './Navbar';


// // const h1=React.createElement("h1",{align:"center"},"Heading created using React");
// // const p=React.createElement("p",null,"Content of paragraph");
// // const div=React.createElement("h1",null,h1,p);

// const marks=[15,25,36,57];
// const add={
//     city:"punchKula",
//     pincode:123456,
//     state:"haryana"
// }
// const div=<div>
//     <h1>Hello {name}</h1>
//     <p>content of a paragraph</p>
//     <p>marks:{marks.toString()}</p>
// </div>
// function fullName(firstname,lastname){
//     return firstname+""+lastname;
// }
// const root=document.querySelector("#root");
// createRoot(root).render(div)
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

function Navbar() {
  return (
    <div className="nav1">
      <div className="logo1">ShopEasy</div>
      <div className="links1">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
      <button className="btn1">Login</button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<Navbar />);