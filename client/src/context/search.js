import {useState,useContext, createContext} from 'react'

const SearchContext = createContext()
const SearchProvider =({children}) => {
    const [auth,useSearch]= useState({
        keyword: "",
        results: [],
    });

    return (
        <SearchContext.Provider value={[auth,useSearch]}>
            {children}
        </SearchContext.Provider>
    )
}

//custom hook
const useSearch =() => useContext(SearchContext)

export {useSearch,SearchProvider}