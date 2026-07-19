import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  
  const [response, setResponse] = useState([])
  const [Next, setNext] = useState(1)
  
  let data =async ()=>{
    let getData=await axios.get(`https://picsum.photos/v2/list?page=${Next}&limit=14`);
    setResponse(getData.data)
  }
  useEffect(()=>{
    data()
  },[Next])
  function next() {
    setNext(Next+1)
  }
  function prev() {
    if(Next>1){
      setNext(Next-1)
    }
  }
  return (
    <div>
      <div id='main-item'>
        {response.map((el,idx )=>{
          return <>
          <div key={idx.id}>
            <img src={el.download_url}></img>
          </div>
          </>
        })}
      </div>
      <footer>
        <div id='decide'>
          <button style={{opacity : Next ==1? 0.5 : 1}} onClick={prev}>Prev</button>
          <button onClick={next}>Next</button>
        </div>
      </footer>
    </div>
  )
}

export default App