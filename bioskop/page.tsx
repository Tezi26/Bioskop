import React from 'react'
import Link from "next/link";
import "./film.css"


export default function page() {
  return (
     <body> 
     

    
     <div className="navbarnya">
       <div className="logo">
  <img src="logo.png" className="fot" /> </div>
      <ul>
        <li><Link href="#">Bioskop</Link></li>
        <li><Link href="#">Food</Link></li>
        <li><Link href="#">Film</Link></li>
        <li><Link href="#">Tempat</Link></li>
        
      </ul>
      </div>
      <div className='aturjo'> 
        <h1>BIOSKOP <span className='warnaji'> XII:3 </span></h1>
      </div>
      <h1 className='atur'> Lagi Tayang</h1>


      <div className='kartu'> 
         <div className="movie-card">
      <img
        src="chainsaw.jpg"
        alt="Hope On The Stage"
        className="movie-image"
      />

      <div className="overlay">
        <h4 className="release-date">CHAINSAW MAN</h4>
        <div className="buttons">
        <li> <Link href="pembelian1" >
          <button className="btn ticket">🎟️ Beli tiket</button>
          </Link>
          </li>
        </div>
      </div>
    </div>
     <div className="movie-card">
      <img
        src="ui.jpg"
        alt="Hope On The Stage"
        className="movie-image"
      />

      <div className="overlay">
        <h4 className="release-date">SPIDER MAN INTO THE SPIDER VERS</h4>
        <div className="buttons">
         <li> <Link href="pembelian2" >
          <button className="btn ticket">🎟️ Beli tiket</button>
          </Link>
          </li>
        </div>
      </div>
    </div>
     <div className="movie-card">
      <img
        src="kuda.jpg"
        alt="Hope On The Stage"
        className="movie-image"
      />

      <div className="overlay">
        <h4 className="release-date">UMA MUSUME</h4>
        <div className="buttons">
         <li> <Link href="pembelian3" >
          <button className="btn ticket">🎟️ Beli tiket</button>
          </Link>
          </li>
        </div>
      </div>
    </div>
     <div className="movie-card">
      <img
        src="tama.jpg"
        alt="Hope On The Stage"
        className="movie-image"
      />

      <div className="overlay">
        <h4 className="release-date">ONE PUNCH MAN</h4>
        <div className="buttons">
        <li> <Link href="pembelian4" >
          <button className="btn ticket">🎟️ Beli tiket</button>
          </Link>
          </li>
        </div>
      </div>
    </div>


      </div>
    
  

    </body>
  )
}
