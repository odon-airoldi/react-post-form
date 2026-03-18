import { useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import './App.css'

function App() {


  const [dataForm, setDataForm] = useState({})

  console.log(dataForm)

  function handlerInput(e) {

    setDataForm({ ...dataForm, [e.target.name]: e.target.value })

    console.log(dataForm.name)
  }


  return (
    <div className="container py-5">

      <form className="row g-3">
        <div className="col-12">
          <label className="form-label">Author</label>
          <input type="text" className="form-control" id="" name="Author" value={dataForm.name} onChange={handlerInput} />
        </div>
        <div className="col-12">
          <label className="form-label">Title</label>
          <input type="text" className="form-control" id="" name="Title" value={dataForm.name} onChange={handlerInput} />
        </div>
        <div className="col-12">
          <label className="form-label">Body</label>
          <input type="text" className="form-control" id="" name="Body" value={dataForm.name} onChange={handlerInput} />
        </div>
        <div className="col-12">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="gridCheck" />
            <label className="form-check-label">
              Public
            </label>
          </div>
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Sign in</button>
        </div>

        <div className="col-sm-10">
          <div className="form-check">
            <input className="form-check-input" type="radio" name="gridRadios" id="gridRadios1" value="option1" />
            <label className="form-check-label" for="gridRadios1">
              Public
            </label>
          </div>
          <div className="form-check">
            <input className="form-check-input" type="radio" name="gridRadios" id="gridRadios2" value="option2" />
            <label className="form-check-label" for="gridRadios2">
              Draft
            </label>
          </div>
        </div>

      </form >

    </div >
  )
}

export default App
