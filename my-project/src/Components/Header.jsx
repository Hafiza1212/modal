import React  from 'react'
import woman from '../assets/Images/woman.png'







const Header = () => {
var head = document.querySelector(".head")


var state = false


function HandleClick(){

if(state == true){
    head.style.backgroundColor='red'
    state = false
}
 else{
    head.style.backgroundColor='blue'
    state = true
 }

}

function HandleClick2(){
if(state==true){
    head.style.backgroundColor='red'
    state=false
}
 else{
    head.style.backgroundColor='green'
    state=true
 }
}

function HandleClick3(){
if(state==true){
    head.style.backgroundColor='red'
    state=false
}
 else{
    head.style.backgroundColor='purple'
    state=true
 }
}


function HandleClick4(){
if(state==true){
    head.style.backgroundColor='red'
    state=false
}
 else{
    head.style.backgroundColor='brown'
    state=true
 }
}







  return (
    <>
    <div className= 'head h-[100px] w-full flex items-center justify-between bg-red-600'>
     <img src={woman} className='h-[50px] w-[50px] rounded-full hover:scale-300 duration-300'/> 
<div className='flex gap-[20px] pr-[200px] '>
  <button onClick={HandleClick}className='button1'>Light </button>

  <button onClick={HandleClick2}className='button2'> dark </button>
  <button onClick={HandleClick3}  >ocene </button>
  <button onClick={HandleClick4} >business</button>

</div>

</div>
</>

     
  )
}

export default Header