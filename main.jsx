import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react';

class Bike extends React.Component
{
  constructor()
  {
    super()
    this.state = {
      color : "Red"
    }
  }
  changeco = () =>
  {
    this.setState({color : "blue "})
    this.alert("Deniggafication")
  }
render()
{
  return(
    <>
      <p> This is Me </p>
      <h1>Change the {this.state.color} {this.alert} </h1>
      <button type='button' onClick={this.changeco}>Change colour </button>

    </>
    
  )
}
}
createRoot(document.getElementById('root')).render(< Bike />);


class Image extends React.Component
{
  constructor()
  {
    super()
    this.state = {
      name : "Aizen"
    }
    
  }
  render()
  {
    return(
      <>
      <h1> Pictorate of {this.state.name} </h1>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM-yDT_pHnpBLmqMN7mE0t2N79V_7ip6qw5levmH-2FsJ-PWirTfdZqaDO-XGR_HatEXjaYqPOaA13m00b5HID8ZJ-9s8--QtKskHl8GKU&s=10" width="400" height="200"/>  
      </>
    )
  }

}
createRoot(document.getElementById('joe')).render(<Image />);
function Sui(props)
{
  return(
      <div style={{background : 'violet'}}>
        <h2> Swords </h2>
        <div> {props.children}</div>
      </div>

  );
}
function Aiz(props)
{
  return(
      <div style={{background : 'purple', width :"400" ,height : "500"}}>
        <h2> Hypnosis </h2>
        <div> {props.children}</div>
      </div>

  );
}
function Aizen()
{
  return(
    <>
      <Sui>
        <h1>Peoples are imitation of monkey</h1>
      </Sui>
      <Aiz>
        <h1> Gods are imitation of people </h1>

      </Aiz>
    </>
  );
}
createRoot(document.getElementById('aizen')).render(<Aizen/>);