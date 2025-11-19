import '../styles/globals.css'
import { useEffect } from 'react'

function MyApp({Component,pageProps}){
  useEffect(()=>{
    if ('serviceWorker' in navigator){
      navigator.serviceWorker.register('/sw.js').then(()=>{
        console.log('sw registered')
      }).catch(()=>{})
    }
  },[])

  return <Component {...pageProps} />
}

export default MyApp
