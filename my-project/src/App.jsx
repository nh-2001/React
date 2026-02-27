import { useState } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import { useEffect } from 'react'
import { useContext } from 'react'
import { LoadingContext } from './context/LoadingContext'
import LoginPage from './components/LoginPage'

function App() {
  const [userList, setUserList] = useState([]);

  const { isLoading, setIsLoading } = useContext(LoadingContext);

  useEffect(() => {
    setIsLoading(true)
    fetch("http://localhost:8080/api/students", { method: "GET" })
      .then(res => res.json())
      .then(data => {
        setUserList(data);
        setIsLoading(false)
      });
  }, [])

  const handleOnSubmit = (newUser) => {
    setUserList((currentUserList) => ([...currentUserList, newUser]))
  }
  return (
    <>
        {/* <UserForm onSubmit={handleOnSubmit}></UserForm>
        <UserList users={userList} ></UserList> */}
        
        <LoginPage></LoginPage>
    </>

  )
}

export default App
