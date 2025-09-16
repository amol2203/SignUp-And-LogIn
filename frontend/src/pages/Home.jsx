import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [products, setProducts] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'))
    }, [])

    const handleLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User Loggedout');
        setTimeout(() => {
            navigate('/login');
        }, 1000)
    }

    const fetchProducts = async () => {
        try {
            const url = `${process.env.REACT_APP_API_URL}/products`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            }
            const response = await fetch(url, headers);
            const result = await response.json();
            console.log(result);
            setProducts(result);
        } catch (err) {
            handleError(err);
        }
    }
    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <>
        <div className='container col-md-12 mt-5'>
            <div className="row align-items-center">
        <div className="col-md-11">
            <h1 className='text-primary'>Welcome {loggedInUser}</h1>

        </div>
        <div className="col-md-1">

            <button className='bg-danger border border-0 py-1 px-4 rounded text-light fw-bold'  onClick={handleLogout}>Logout</button>
        </div>
            


            </div>
        </div>
            <div className='col-md-12 mt-5'>
                <div className="row">



                {
                    products && products?.map((item, index) => (
                        // <ul key={index}>
                        //     <span>{item.name} : {item.price}</span>
                            
                        // </ul>
                        <div className="col-md-3 mt-4" key={index}>

                    <div className="card"  style={{width: "18rem"}}>
  <img src={item.imageUrl} className="card-img-top" alt="..." style={{height:"200px"}}/>
  <div className="card-body">
    <h4 className="card-title fw-bold">{item.name}</h4>
    <h6 className="card-title text-warning">Model: {item.modelNo}</h6>
    <h5 className="card-title text-success">Price: {item.price}</h5>
    <p className="card-text"><span className='fw-bold'>Description:</span> {item.description}</p>
    <a href="#" className="btn btn-primary">Know more</a>
  </div>
</div>
                        </div>
                    ))


                }
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default Home
