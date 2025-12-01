
import './App.css'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';



function App() {
  const [principle, setprincipe] = useState("")
  const [rate, setrate] = useState("")
  const [year, setyear] = useState("")
  const [interest, setinterest] = useState(0)

  const [isPrincipe, setisPrincipe] = useState(false)
  const [isRate, setisRate] = useState(false)
  const [isYear, setisYear] = useState(false)


  const validate = (e) => {
    console.log(e.target.name);
    console.log(e.target.value);

    // console.log(!!e.target.value.match('^[0-9]*$'));


    if(!!e.target.value.match('^[0-9]*$')){
       if(e.target.name == 'principle'){
        setprincipe(e.target.value)
        setisPrincipe(false)
       }
       else if(e.target.name == 'rate'){
           setrate(e.target.value)
           setisRate(false)
       }
       else{
        setyear(e.target.value)
        setisYear(false)
       }
    }
    else{
        if(e.target.name == 'principle'){
        setprincipe(e.target.value)
        setisPrincipe(true)
       }
       else if(e.target.name == 'rate'){
           setrate(e.target.value)
           setisRate(true)
       }
       else{
        setyear(e.target.value)
        setisYear(true)
       }
    }
  }

  const handlereset = ()=>{
    setprincipe("")
    setrate("")
    setyear("")
    setinterest(0)
    setisPrincipe(false)
    setisRate(false)
    setisYear(false)
  }

  const handleCalculate = ()=>{
    setinterest((principle*rate*year) / 100)
  }

  return (
    <>
      <div className='vh-100 w-100 bg-black d-flex justify-content-center align-items-center'>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-4"></div>
            <div className="col-md-4">
              <div className='bg-light rounded p-5'>
                <h1>Simple Interest App</h1>
                <p>calculate your simple interest easily</p>
                <div className='bg-warning rounded p-3 d-flex justify-content-center align-items-center flex-column'>
                  <h2>₹ {interest}</h2>
                  <p>Total Simple Interest</p>
                </div>


                <div className="my-3">
                  <TextField id="outlined-basic" value={principle} onChange={(e) => validate(e)} label="₹ principal amount" variant="outlined" className='w-100' name='principle' />
                  {isPrincipe && <p className='text-danger'>Invalid input</p>}
                </div>
                <div className="mb-3">
                  <TextField id="outlined-basic" value={rate} onChange={(e) => validate(e)} label="Rate of Interest(%)" variant="outlined" className='w-100' name='rate' />
                  {isRate &&<p className='text-danger'>Invalid input</p>}

                </div>
                <div className="mb-3">
                  <TextField id="outlined-basic" value={year} onChange={(e) => validate(e)} label="Year(yr)" variant="outlined" className='w-100' name='year' />
                  {isYear && <p className='text-danger'>Invalid input</p>}

                </div>
                <div className="mb-3 d-flex justify-content-between">
                  <Button onClick={handleCalculate} variant="contained" disabled={isPrincipe && isRate && isYear ? true:false} className='p-3' style={{ width: '190px' }} color='success'>Calculate</Button>
                  <Button variant="outlined" onClick={handlereset} className='p-3' style={{ width: '190px' }}>Reset</Button>
                </div>
              </div>
            </div>
            <div className="col-md-4"></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
