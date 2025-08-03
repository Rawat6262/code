import { useState } from 'react'

function App(prop) {
    const [text, settext] = useState('')
    const [text2, settext2] = useState('black')
    const [myobj, setobj] = useState({
      backgroundColor:'black',
      color:'white'
    })
    function up(){
      console.log(text[0]);
      let big = text[0].toUpperCase()+text.slice(1).toLowerCase();
      console.log(big)
      settext(big)
    }

    let handle =(e)=> {
      settext(e.target.value);
    }
   
    let handle2 =()=>{
     settext(text.toUpperCase())
    }
    function cop(){
      window.navigator.clipboard.writeText(text);
      text.current?.select()
      
    }
function white(){
  if(myobj.backgroundColor==='black' && text2 === 'black'){
    setobj({backgroundColor:'white',
      color:'black'
    })
settext2('white')
  }else{
    setobj({backgroundColor:'black',
      color:'white'
    })
    settext2('black')
  }
 
}
function cut(){
  console.log(text.trim())
}
  return (
    <>
    <div className='container' style={myobj}>
    <nav className="navbar navbar-expand-lg bg-body-tertiary " style={{
      backgroundColor: 'black', color: 'white'
    }} >
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Link</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
<div className="container">
  <h2>Enter the Text here</h2>
  <textarea className='textt' style={{width:'600px',
    height:'250px' 
  }} value={text} onChange={handle}></textarea>
  <button onClick={handle2}>Text To UpperCase</button>
  <h2>words {(text.split(' ').length) - 1} charactar {text.length}</h2>
  <h2>preview</h2>
  <p>{text}</p>
</div>
<div>
  <button onClick={up}>up</button>
  <button onClick={cut}>cut</button>
<button onClick={cop}>copy</button>
<button onClick={white}>{text2}</button>
</div>
</div>
    </>
  )
}

export default App
