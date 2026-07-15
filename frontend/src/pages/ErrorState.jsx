
export const ErrorState=({onRetry})=>{
    return(
        <div>
        <h1>Doslo je do greske </h1>
       
       
       {onRetry &&
        <button onClick={onRetry}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        
        >
            Pokusajte ponovo</button>
            }
        </div>
    )
}