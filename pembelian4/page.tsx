import React from 'react'
import "./bla.css"
import Link from "next/link";
export default function page() {
  return (
    <body>
    <div className='aturjo'> 
        <div><img src="tama.jpg" alt="poster 1" className="kartunya" /></div>
        <div className='balok'> 
          <div><h1>One Punch man</h1></div>
          <div><h2>One Punch Man adalah anime dan manga karya ONE yang mengisahkan Saitama, pria biasa yang berlatih begitu keras hingga menjadi pahlawan terkuat di dunia. Ia bisa mengalahkan semua musuh dengan satu</h2></div>
         
          <div><h2>ukulan, tapi justru merasa bosan karena tak ada lawan yang sebanding. Ceritanya menggabungkan aksi, humor, dan kritik terhadap dunia pahlawan yang penuh ego serta pencitraan. </h2></div>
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
