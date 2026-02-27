export default function LoginPage() {

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log("Submitted!!")
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h1>Login</h1>
                <span>Username: <input type="email" required/></span>
                <span>Password: <input type="password" minLength={8} required/></span>
                <button>Login</button>
            </form>
        </>
    )
}
