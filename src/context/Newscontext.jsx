import { createContext, useContext, useState } from "react";
import api from "../config/axios";



//create
//provide
//use context

const Newscontext = createContext();

const Newscontextprovider = ({ children }) => {

    const [news, setnews] = useState([]);

    const [loading,setloading]=useState(false)

    
    const fetchNews = async (url="/everything?q=india") => {

        setloading(true);
        try {
            const respone = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`)
            setloading(false);
            return respone.data;
            
        } catch (error) {
            console.log(error);
             setloading(false);
        }



    }
    
    const value = {
        news,
         setnews,
         fetchNews,
         loading,
    }
    return (
        <Newscontext.Provider value={value}>
            {children}
        </Newscontext.Provider>
    )
}

const useNewscontext = () => {
    return useContext(Newscontext);
}

export { Newscontextprovider, useNewscontext };
