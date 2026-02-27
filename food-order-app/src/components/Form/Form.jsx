import "../Form/Form.css"

export default function Form() {
    return (
        <>
            <div className="form-overlay">
                <div className="form-container">
                    <div className="form-header">
                        <h2>Contact Us</h2>
                        <span className="form-close">&times;</span>
                    </div>
                    <form className="form-body">
                        <label>
                            Name:
                            <input
                                type="text"
                                name="name"
                                required
                            />
                        </label>
                        <label>
                            Email:
                            <input
                                type="email"
                                name="email"
                                required
                            />
                        </label>
                        <label>
                            Phone No.:
                            <input
                                type="number"
                                name="number"
                                minLength={10}
                                maxLength={10}
                                required
                            />
                        </label>
                        <label>
                            Address:
                            <textarea
                                name="address"
                                required
                            />
                        </label>
                        <button type="submit" className="form-submit-btn">Order</button>
                    </form>
                </div>
            </div>
        </>
    )
}
