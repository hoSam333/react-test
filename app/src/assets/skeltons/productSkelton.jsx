import ContentLoader from "react-content-loader"

const MyLoader = () => {

    const  count = Array( 8 ).fill( 0 )
    
    return <div className="grid gap-5 mt-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {
            count.map( ( _ , index ) => {
                
          return <ContentLoader key={index}
            speed={2}
            width={400}
            height={300}
            viewBox="0 0 400 300"
            backgroundColor="#d6d6d6"
            foregroundColor="#ecebeb"
          >
            <rect x="34" y="7" rx="5" ry="5" width="242" height="176" /> 
            <circle cx="458" cy="204" r="8" /> 
            <rect x="64" y="195" rx="3" ry="3" width="194" height="7" /> 
            <rect x="94" y="215" rx="3" ry="3" width="132" height="7" /> 
            <rect x="39" y="241" rx="6" ry="6" width="43" height="41" /> 
            <rect x="236" y="241" rx="6" ry="6" width="43" height="41" />
          </ContentLoader>
            } )

        }

    </div>

}

export default MyLoader
