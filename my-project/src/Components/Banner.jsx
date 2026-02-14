import React from 'react'


const Banner = () => {

const hello = document.querySelector(".hello")


function HandleClick(){
 if (hello.style.display === "none") {
    hello.style.display = "block"; 
  } else {
    hello.style.display = "none"; 
  }
   
}




  









  return (
    <div className='banner'onClick={HandleClick}>Banner
      <div className='hello h-[150px] w-[600px] bg-red-600  text-white m-auto text-center
      pt-[25px] display-none rounded-[9.5px]'>
        <h2>X</h2>
        <h2>Modal Header</h2>
        <h2>Modal Body</h2>
        <h2>Modal Footer</h2>
      </div>
    </div>
  )
}

export default Banner