import { useState } from "react";
import { LoadingContext } from "../context/LoadingContext";
import { useContext } from "react";

export default function UserForm({ onSubmit }) {

    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    const { setIsLoading } = useContext(LoadingContext)

    const addUser = () => {
        setIsLoading(true)
        fetch("http://localhost:8080/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData)
        })
            .then(res => res.json())
            .then(data => {
                onSubmit(data)
                setFormData({
                    name: "",
                    email: ""
                });
                setIsLoading(false)

            });
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    return (
        <>
            <span>Name: <input type="text" name="name" onChange={handleChange} required /></span>
            <span>Email: <input type="email" name="email" onChange={handleChange} required /></span>
            <button onClick={addUser}>Add User</button>
        </>
    )
}