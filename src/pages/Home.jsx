import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.webp';
import { Helmet } from "react-helmet";

<Helmet>
  <title> Estilo Moi</title>
  <meta name="description" content="Tienda online. Explora nuestra colección destacada." />
</Helmet>

const Home = () => {
  return (
    <div>
      {/* HERO */}
      <div className="container-fluid p-0">
        <div className="position-relative">
          <img
            src={heroImage}
            alt="Portada Estilo Moi ropa y estilo Estilo Moi"
            className="w-100"
            style={{ maxHeight: '600px', objectFit: 'cover' }}
          />
          <div
            className="position-absolute top-50 start-50 translate-middle text-center text-white"
            style={{
              backgroundColor: 'rgba(0,0,0,0.4)',
              padding: '2rem',
              borderRadius: '10px',
            }}
          >
            <h1 className="display-4 fw-bold">Estilo Moi</h1>
            <p className="lead">Explora nuestra colección de moda y estilo</p>
            <Link to="/productos" className="btn btn-light btn-lg mt-3">
              Explora la tienda
            </Link>
          </div>
        </div>
      </div>

      

      {/* PRODUCTOS DESTACADOS */}
      <div className="container py-5">
        <h3 className="text-center mb-4 fw-semibold">PRODUCTOS DESTACADOS</h3>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img src="https://scontent.feoh3-1.fna.fbcdn.net/v/t39.30808-6/508433013_1242701587868406_5348575740080955624_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeH1bK43AtfXWyZRttyQofOf14BdmJ4tiAPXgF2Yni2IA_omgMu2DdSBLd6QrBZl9tA&_nc_ohc=yalKyOiZbe8Q7kNvwGNmdNV&_nc_oc=Admzx4ssTagTbAPcBttmhAEGSVNsaaPutP_ILTbYWkJELWi4m9qqsf2y-sOoeOKU4feuNZoReF7mdm9Pm2TM5F28&_nc_zt=23&_nc_ht=scontent.feoh3-1.fna&_nc_gid=WvVevC3zZet2ORdPgYesbg&oh=00_AfTyEw1hMpLC8eRx7jlcmG_x3Rqh-W_BbdV2upVKyapaJg&oe=6884AA69" className="card-img-top" alt="Camiseta lazo Sailor Moon" />
              <div className="card-body text-center">
                <h5 className="card-title">Camiseta lazo Sailor Moon 🌙</h5>
                <p className="card-text">$70.000</p>
                <Link to="/productos" className="btn btn-outline-dark btn-sm">Ver más</Link>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img src="https://scontent.fpei3-1.fna.fbcdn.net/v/t1.6435-9/125249931_2748852182043263_6881851644135912100_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHiZTwa7WnUWKTrp9qAo1KsteEbf1YV99C14Rt_VhX30DGFqhEUbxuWERgKYmlqj9k&_nc_ohc=JTPcK215k1AQ7kNvwECKZfk&_nc_oc=AdmdrPfZRh4HNgrB8vYFKaaYWhyH9VJuqIA4xJVDfikHDuYZyX_zRRLiStNSUKtUuaxSShBa53ewpc2ld0GzyTbu&_nc_zt=23&_nc_ht=scontent.fpei3-1.fna&_nc_gid=wTpGa6AZyNSyryZmZXUaHg&oh=00_AfT9geAVh7c5MTN9YA7sI7Zufe80jFIIUWxZ2NddeFVioQ&oe=68A5FB6E" className="card-img-top" alt="A MARTE más no pude" />
              <div className="card-body text-center">
                <h5 className="card-title">A MARTE más no pude✨</h5>
                <p className="card-text">$120.000</p>
                <Link to="/productos" className="btn btn-outline-dark btn-sm">Ver más</Link>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img src="https://scontent.fpei1-1.fna.fbcdn.net/v/t39.30808-6/487791357_1178838210921411_8180080231176016864_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFOl3QKXKJTfuBQZOx7GME6Pf_Y64h8-K49_9jriHz4rtV4mBbRG5XN3BidN_XETHE&_nc_ohc=s_RgVSOrUHoQ7kNvwGVWvzG&_nc_oc=AdmkltH1F83ZJp8ehUWRU4bozNMVkqMSgIHwQO_AF1qEDNN7jEtHxK8yljlYQb6o9vE0Udy4WO3flvVOSFGyYC2R&_nc_zt=23&_nc_ht=scontent.fpei1-1.fna&_nc_gid=Xh2M7lb7bN6YbGvIFWfduA&oh=00_AfS5HtJgTfLi430cF2ACHbAs5NGv36nwbrfsPtuUz2Mvag&oe=68845F82" className="card-img-top" alt="Camisetas 𝗠𝗔𝗬𝗢𝗥 𝗟𝗘𝗔𝗚𝗨𝗘 en ranglan azul" />
              <div className="card-body text-center">
                <h5 className="card-title">Camisetas 𝗠𝗔𝗬𝗢𝗥 𝗟𝗘𝗔𝗚𝗨𝗘 en ranglan azul</h5>
                <p className="card-text">$40.000</p>
                <Link to="/productos" className="btn btn-outline-dark btn-sm">Ver más</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link to="/productos" className="btn btn-dark btn-lg">Ver toda la colección</Link>
        </div>
      </div>

      {/* BENEFICIOS */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h3 className="mb-4 fw-semibold">¿Por qué elegir Estilo Moi?</h3>
          <div className="row">
            <div className="col-md-4 mb-4">
              <i className="fas fa-tshirt fa-3x text-dark mb-3"></i>
              <h5 className="fw-bold">Moda única</h5>
              <p>Diseños exclusivos y modernos que resaltan tu estilo.</p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="fas fa-truck fa-3x text-dark mb-3"></i>
              <h5 className="fw-bold">Envío rápido</h5>
              <p>Entregas seguras y a tiempo a toda Colombia.</p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="fas fa-lock fa-3x text-dark mb-3"></i>
              <h5 className="fw-bold">Pagos seguros</h5>
              <p>Con Wompi, Nequi y otros métodos confiables.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
