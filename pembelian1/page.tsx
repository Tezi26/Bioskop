import React from 'react'
import "./bla.css"
import Link from "next/link";
export default function page() {
  return (
    <body>
    <div className='aturjo'> 
        <div><img src="chainsaw.jpg" alt="poster 1" className="kartunya" /></div>
        <div className='balok'> 
          <div><h1>Chainsaw Man</h1></div>
          <div><h2>Chainsaw Man adalah anime dan manga karya Tatsuki Fujimoto yang bercerita tentang Denji, seorang Chainsaw Man adalah anime dan manga karya Tatsuki Fujimoto yang bercerita tentang Denji, seorang pemuda miskin yang bekerja memburu iblis untuk melunasi utang ayahnya. Setelah dikhianati dan dibunuh,</h2></div>
         
          <div><h2>Cia diselamatkan oleh anjing iblis bernama Pochita dan berubah menjadi manusia setengah iblis dengan gergaji mesin di tubuhnya. Ceritanya penuh aksi brutal, emosi, dan tema gelap tentang kehidupan, impian, dan kemanusiaan. </h2></div>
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
