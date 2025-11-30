import { useEffect, useState } from 'react'
import './App.css'
import { addDoc, collection, doc, onSnapshot, deleteDoc} from 'firebase/firestore'
import { db } from './firebase/Config'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";


function App() {

  const [transactions, setTransactions] = useState(null)

  const [title, setTitle] = useState(null)
  const [price, setPrice] = useState(null)
  const [url, setUrl] = useState(null)

  const deleteDocument = (id) =>{
    deleteDoc(doc(db, "tranzaksiya", id))
    .then(res => { toast.warning("Ma'lumot o'chirib tashlandi!") })
    .catch(err => { toast.error("Malumotni o'chirib bo'lmadi") })

  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    addDoc(collection(db, "tranzaksiya"), {
      title,
      price: Number(price),
      url
    })
      .then(res => { toast.success("Maxsulot muvaffaqiyatli qo'shildi!") })
      .catch(err => { toast.error("Xatolik yuz berdi, qayta urinib ko'ring!") })
    e.target.reset()
    setTitle(null)
    setPrice(null)
    setUrl(null)
  }


  useEffect(() => {
    const subscribe = onSnapshot(collection(db, "tranzaksiya"), (querySnapshot) => {
      const data = []
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      })
      setTransactions(data)
    })
    return () => subscribe()
  }, [])

  return (
    <>
      <ToastContainer />
      <div className="data-transaction">
        <form className="add-data" onSubmit={handleSubmit}>
          <h2 className='title'>Add Data</h2>
          <label>
            <span>Sarlavha kiriting:</span>
            <br />
            <input type="text"
              placeholder='Maxsulot nomini kiriting...'
              required autoComplete='off'
              onChange={(e) => setTitle(e.target.value)} />
          </label>
          <br />
          <label>
            <span>Narxni kiriting:</span>
            <br />
            <input type="number" placeholder='Narx qiymatini kiriting...'
              required autoComplete='off'
              onChange={(e) => setPrice(e.target.value)} />
          </label>
          <br />
          <label>
            <span>Url kiriting:</span>
            <br />
            <input type="url" placeholder='Url kiriting...'
              required autoComplete='off'
              onChange={(e) => setUrl(e.target.value)} />
          </label>
          <br />
          <button className='btn'>Maxsulot Qo'shish</button>

        </form>

        <ul className='container'>
          {
            transactions && transactions?.map((data) => {
              return (
                <li key={data.id}>
                  <div className='text'>
                    <h2> Title: {data.title}</h2>
                    <p> Price: {data.price}</p>
                    <button className='delete' onClick={()=> deleteDocument(data.id)}>delete</button>
                  </div>
                  <img className='photo' width={100} src={data.url} alt="" />
                </li>
              )
            })
          }
        </ul>

      </div>


    </>
  )
}

export default App
