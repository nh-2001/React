import { useState } from "react"
import "./Player.css"

export default function Player({ name, symbol, isActivePlayer }) {

    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(name);


    let btnText = "Edit"
    let playerName = <span className="playerName">{editedName}</span>

    const handleInputChange = (event) => {
        setEditedName(event.target.value)
    }

    const handlePlayerEdit = () => {
        setIsEditing((currentEditState) => !currentEditState)
    }

    if (isEditing) {
        btnText = "Save"
        playerName = <input type="text" value={editedName} onChange={handleInputChange} required />
    }

    return (
        <>
            <li className={isActivePlayer ? "player-turn" : "player"}>
                {playerName}
                <span className="playerSymbol">{symbol}</span>
                <button onClick={handlePlayerEdit}>{btnText}</button>
            </li>
        </>
    )

}