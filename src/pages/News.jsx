import { useState } from 'react'
import Wrapper from '../componenets/Wrapper'
import { useEffect } from 'react'
import { useNewscontext } from '../context/Newscontext'
import Loader from '../componenets/Loader'


const News = ({ className }) => {

    const { news, setnews, fetchNews,loading } = useNewscontext();
    useEffect(() => {
        (async () => {
            const data = await fetchNews();
           
            setnews(data.articles);

        })()
    }, [])

    if(loading ) return <Loader className={" w-fit m-auto py-24 mb-32"}/> 



    return (
        <Wrapper>
            <div className={`grid grid-cols-4 gap-6 ${className}`}>
                {news.map((newdetails,index)=>{
                      if (!newdetails.urlToImage) return null;
                    return (

                        <Newscard  key={index} detail={newdetails}/>
                    )
                })}
               
            </div>
        </Wrapper>
    )
}

const Newscard = ({detail}) => {
    
    return (
        <div className="card bg-base-200  shadow-sm">
            <figure>
                <img
                   className='w-full aspect-video object-contain'
                    src={detail?.urlToImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title line-clamp-2">{detail?.title}</h2>
                <p className='line-clamp-3'>{detail.description}</p>
                <div className="card-actions justify-end mt-4">
                    <button  onClick={() => window.open(detail.url)} className="badge-outline btn">Read More</button>
                </div>
            </div>
        </div>
    )
}

export default News
