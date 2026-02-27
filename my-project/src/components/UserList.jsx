import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { LoadingContext } from "../context/LoadingContext";

export default function UserList({ users }) {

    const { isLoading, setIsLoading } = useContext(LoadingContext);

    return (
        <>
            <div>
                {isLoading && <p>Loading the data</p>}
                {!isLoading && users.length === 0 && <p>No Users</p>}
                {users.length > 0 &&
                    <ol>
                        {users.map((user) => (
                            <li key={user.id}>{user.name} {user.email}</li>
                        ))}
                    </ol>
                }
            </div>
        </>
    )
}