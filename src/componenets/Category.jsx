import React from 'react'
import Wrapper from './Wrapper'
import { useNewscontext } from '../context/Newscontext'

const Category = ({ className }) => {

    const { setnews, fetchNews } = useNewscontext();

    const categories = ['business', 'entertainment', 'general', ' health', 'science', 'sports', 'technology']

    const handleclick = async (e) => {
        const cat=e.target.value;
        const data = await fetchNews(`/everything?q=${cat}`);
        setnews(data.articles);
    }

    return (

        <div className={`${className}`}>


            <Wrapper>
                <div className={`max-w-full w-fit m-auto flex overflow-x-auto px-4 scrollbar-none gap-5`}>
                    {categories.map((Category) => {
                        return (

                            <button onClick={handleclick} key={Category} value={Category} className="btn btn-active btn-primary">{Category}</button>
                        )
                    })}

                </div>
            </Wrapper>
        </div>
    )
}

export default Category
