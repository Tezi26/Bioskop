import React from 'react'
import "./bla.css"
import Link from "next/link";
export default function page() {
  return (
    <body>
    <div className='aturjo'> 
        <div><img src="ui.jpg" alt="poster 1" className="kartunya" /></div>
        <div className='balok'> 
          <div><h1>Spider Man</h1></div>
          <div><h2>Miles Morales adalah versi lain dari Spider-Man dalam semesta Marvel. Ia adalah remaja keturunan Afrika-Amerika dan Puerto Rico yang mendapat kekuatan laba-laba mirip Peter Parker. Selain kemampuan dasar </h2></div>
          <div><h2>Spider-Man, Miles juga punya kekuatan unik seperti kamuflase dan serangan bio-listrik bernama Venom Blast. Kisahnya menyoroti perjuangannya menjadi pahlawan sambil menyeimbangkan kehidupan pribadi dan tanggung jawab besar sebagai Spider-Man baru. </h2></div>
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
