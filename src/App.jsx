import { useState } from 'react'
import axios from 'axios'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import './App.css'

function App() {


  const [dataForm, setDataForm] = useState({
    author: '',
    title: '',
    body: '',
    public: true
  })


  function handlerInput(e) {

    setDataForm({ ...dataForm, [e.target.name]: e.target.value })

  }
  console.log(dataForm)


  function handleSubmit(e) {

    e.preventDefault()

    axios.post('https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts', dataForm)
      .then(response => {
        console.log(response.data)
      })


  }



  return (
    <div className="container py-5">

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-12">
          <label className="form-label">Author</label>
          <input type="text" className="form-control" id="" name="author" value={dataForm.author} onChange={handlerInput} />
        </div>
        <div className="col-12">
          <label className="form-label">Title</label>
          <input type="text" className="form-control" id="" name="title" value={dataForm.title} onChange={handlerInput} />
        </div>
        <div className="col-12">
          <label className="form-label">Body</label>
          <textarea type="text" className="form-control" id="" name="body" value={dataForm.body} onChange={handlerInput} />
        </div>

        <div className="col-sm-10">
          <div className="form-check">
            <input type="radio" className="form-check-input" id="public" name="public" checked={dataForm.public === true} onChange={() => setDataForm({ ...dataForm, public: true })} />
            <label className="form-check-label" htmlFor="public">
              Public
            </label>
          </div>
          <div className="form-check">
            <input type="radio" className="form-check-input" id="draft" name="public" checked={dataForm.public === false} onChange={() => setDataForm({ ...dataForm, public: false })} />
            <label className="form-check-label" htmlFor="draft">
              Draft
            </label>
          </div>
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary">Sign in</button>
        </div>

      </form>

    </div>
  )
}

export default App
