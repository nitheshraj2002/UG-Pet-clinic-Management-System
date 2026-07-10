import React from 'react'
import Form from 'react-bootstrap/Form';
import { input } from "../data/data"
import { useState } from "react";
import SelectCom from "../components/SelectCom"
import { TableCom } from "../components/Table"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Appointment = () => {
    const [option, setOption] = useState({
        id: 0,
        name: "",
        email: "",
        Password: "",
        Service: "",
        schedule: "",
        petname:"",
        pettype:"",
        petbreeds:"",
        Address: ""
    });
    const [data, setData] = useState([]);
    const [show, setShow] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setOption({ ...option, id: option.id || Math.random(), [name]: value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        
        const indexName = data.findIndex((item) => item.name === option.name);
        const existingIndex = data.findIndex((item) => item.id === option.id);
        if (indexName === -1 && existingIndex === -1) {
            setData((olddata) => [...olddata, option]);
            toast.success('Sccessfully scheduled Created', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        } else {
            if (existingIndex >= 0) {
                data[existingIndex] = option;
                console.log(`${option.id} - updated`);
                toast.success('Update your scheduled ', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    });
            } else {
                console.error("Please Enter your Values ");
                toast.error("Please Enter your Values ", {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    });
            }
        }
        
        setOption({
            id: 0,
            name: "",
            email: "",
            Password: "",
            Service: "",
            schedule: "",
            petname:"",
            pettype:"",
            petbreeds:"",
            Address: ""
        });
        setShow(false);
    };

    const editHandler = (id, type) => {
        if (type === "edit") {
            const newData = data.filter((item) => item.id === id);
            setShow(true);
            setOption(newData[0]);
        } else if (type === "delete") {
            const newData = data.filter((item) => item.id !== id);
            setData(newData);
        }
    };
    return (
        <div className="container-fluid bg-light">
            <ToastContainer />
            <div className="container">
                <div className="justify-content-center">
                    <div className="col-6 col-md-12">
                        <div className="bg-primary py-5 px-4 px-sm-5">
                            <h1>Booking Pet Service</h1>
                            <Form className="py-5" onSubmit={handleSubmit}>
                                <SelectCom input={input} handleChange={handleChange} option={option} />
                                {show ? (
                                    <button type="submit" className="btn btn-lg btn-primary mt-3 mt-md-4 px-5">update</button>
                                ) : (
                                    <button type="submit" className="btn btn-lg btn-primary mt-3 mt-md-4 px-5">ADD</button>

                                )}
                            </Form>
                            {data.length > 0 ? (
                                <TableCom data={data} handler={editHandler} option={option} />
                            ) : (
                                <h4>No Schedule entered</h4>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Appointment