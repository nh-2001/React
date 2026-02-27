import { useState } from "react";
import { createContext } from "react";

export const LoadingContext = createContext();

export default function LoadingProvider ({children}) {

    const [isLoading, setIsLoading] = useState(false);

    return (
        <LoadingContext.Provider value={{isLoading, setIsLoading}}>
            {children}
        </LoadingContext.Provider>
    )
}