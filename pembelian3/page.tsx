import React from 'react'
import "./bla.css"
import Link from "next/link";
export default function page() {
  return (
    <body>
    <div className='aturjo'> 
        <div><img src="kuda.jpg" alt="poster 1" className="kartunya" /></div>
        <div className='balok'> 
          <div><h1>Uma Musume</h1></div>
          <div><h2>Uma Musume: Pretty Derby adalah anime tentang gadis-gadis yang terlahir dengan kemampuan dan jiwa “kuda balap”. Mereka mengikuti berbagai kompetisi lari sambil berlatih keras dan membangun,</h2></div>
         
          <div><h2>ersahabatan. Ceritanya ringan, penuh semangat sportivitas, perjuangan, dan elemen musik. Meski konsepnya unik, anime ini menonjol karena pesan tentang kerja keras dan tekad untuk menjadi yang terbaik. </h2></div>
        <div className='tiket'> 
          <li> <Link href="capek">
           <h1> Beli tiket </h1>
           </Link>
           </li>
           </div>

        </div>

       </div>
    </body>
  )
}
