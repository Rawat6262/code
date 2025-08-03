        import { useState ,useCallback,useEffect, useRef} from 'react'
        function App() {
          let [length , setlength] = useState(8)
          let  [ nomber, isnumalow] = useState(false)
          let [charactar , ischaralow] = useState(false)
          let [password , setpass] = useState('')
          let copypass = useRef(null); 
          let genratepass = useCallback(()=>{
          let pass ='';
          let str ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
          console.log(str)
            if(nomber){
              str += '0123456789';
            
            }
            if (charactar){
              str += '!@#$%^&*()_+';
            }
            console.log(str)
            // console.log('len' ,typeof length); 
          
            for (let i = 1; i <= length; i++){
              let gen =parseInt( Math.floor(Math.random()*str.length+1));
              console.log(gen);
              
              pass += str[gen];
            } 
            setpass(password = pass);
            console.log(password)
          },[length,nomber,charactar,setpass])
          
        useEffect(()=>{
          genratepass()
        },[length,nomber,charactar])
        let copypassword= ()=>{
          copypass.current?.select()
          window.navigator.clipboard.writeText(password)
        }
          return (
            <>
            <h1 style={{background:'red',
              color:'white',
              padding: 5
            }} >{password} </h1>
            <input style={{padding:5}}
            ref={copypass}
            type='text'
            value={password}
            placeholder='Password'

            />
            <button style={{padding:5}}
            onClick={copypassword}>copy</button>
            <br />
            <input 
            type='range'
            value={length}
            min ={4}
            max={50}
            onChange={(e)=>{
              setlength(e.target.value)
            }}
            />
            <label>Length  {length}</label>
            <input
            type='checkbox'
            defaultChecked={isnumalow}
            onChange={()=>{
              isnumalow((pre)=> !pre)
            }}
            />
            <label>Number</label>
            <input
            type='checkbox'
            defaultChecked={ischaralow}
            onChange={()=>{
              ischaralow((pre)=> !pre)
            }}
            />
            <label>charactar</label>
            </>
          )
        }

        export default App
