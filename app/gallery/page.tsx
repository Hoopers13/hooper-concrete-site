"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Modal from "react-modal"
import { asset } from "@/lib/media"

export default function GalleryPage() {
  const [galleryImages, setGalleryImages] = useState<string[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState<string | null>(null)

  useEffect(() => {
    const appElement = document.getElementById("__next");
    if (appElement) {
      Modal.setAppElement(appElement);
    } else {
      console.warn("#__next element not found in the DOM.");
    }
  }, []);

  const openGallery = (images: string[]) => {
    setGalleryImages(images)
  }

  const openImageInFullScreen = (image: string) => {
    setCurrentImage(image)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setCurrentImage(null)
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  /** Jobsite pictures from client email — files in `public/new/` */
  const recentGalleryImages = Array.from({ length: 16 }, (_, i) => i + 1)
    .filter((n) => n !== 13)
    .map((n) => asset(`/new/hooper-concrete-gallery-${String(n).padStart(2, "0")}.jpeg`))

  const images = [
    asset("/General Aarya/IMG_2349.jpg"),
    asset("/General Aarya/IMG_2363.jpg"),
    asset("/General Aarya/IMG_2377.jpg"),
    asset("/General Aarya/IMG_2439.jpg"),
    asset("/General Aarya/IMG_2472.jpg"),
    asset("/General Aarya/IMG_2490.jpg"),
    asset("/General Aarya/IMG_2491.jpg"),
    asset("/General Aarya/IMG_2700.jpg"),
    asset("/General Aarya/IMG_2792.jpg"),
    asset("/General Aarya/thumbnail_IMG_2089.jpg"),
    asset("/General Aarya/thumbnail_IMG_2090.jpg"),
    asset("/General Aarya/thumbnail_IMG_2091.jpg"),
    asset("/General Aarya/thumbnail_IMG_2092.jpg"),
    asset("/General Aarya/thumbnail_IMG_2093.jpg"),
    asset("/General Aarya/thumbnail_IMG_2094.jpg"),
    asset("/General Aarya/thumbnail_IMG_2095.jpg"),
    asset("/General Aarya/thumbnail_IMG_2096.jpg"),
    asset("/General Aarya/thumbnail_IMG_2114.jpg"),
    asset("/General Aarya/thumbnail_IMG_2115.jpg"),
    asset("/General Aarya/thumbnail_IMG_2162.jpg"),
    asset("/General Aarya/thumbnail_IMG_2165.jpg"),
    asset("/General Aarya/thumbnail_IMG_2167.jpg"),
    asset("/General Aarya/thumbnail_IMG_2174.jpg"),
    asset("/General Aarya/thumbnail_IMG_2183.jpg"),
    asset("/General Aarya/thumbnail_IMG_2186.jpg"),
    asset("/General Aarya/thumbnail_IMG_2191.jpg"),
  ].map((image) => ({
    src: image,
    style: { margin: '10px' },
  }))

  return (
    <>
      {/* Inline style override for slick dots/arrows color */}
      <style>{`
        .gallery-carousel .slick-dots li button:before,
        .gallery-carousel .slick-dots li.slick-active button:before {
          color: var(--primary) !important;
          opacity: 1 !important;
        }
        .gallery-carousel .slick-arrow,
        .gallery-carousel .slick-arrow:before {
          color: var(--primary) !important;
          transition: color 0.2s;
        }
        .gallery-carousel .slick-arrow {
          background: transparent !important;
          border-radius: 50%;
          border: 2px solid var(--primary) !important;
          width: 36px;
          height: 36px;
          z-index: 2;
          transition: background 0.2s, color 0.2s;
        }
        .gallery-carousel .slick-arrow:hover,
        .gallery-carousel .slick-arrow:focus {
          background: var(--primary) !important;
          border-color: var(--primary) !important;
        }
        .gallery-carousel .slick-arrow:hover:before,
        .gallery-carousel .slick-arrow:focus:before {
          color: #fff !important;
        }
      `}</style>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />
          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Project <span className="text-primary">Gallery</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Explore our portfolio of completed concrete construction projects across Florida. From multi-million
                dollar commercial developments to beautiful residential installations.
              </p>
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                <Link href="/contact">Start Your Project</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* General Aarya — carousel */}
      <div className="gallery-carousel py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            General Aarya Project Gallery
          </h2>
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: "0px",
              backgroundColor: "#f9f9f9",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Slider {...settings}>
              {images.map((image, index) => (
                <div key={index} style={{ padding: "10px" }}>
                  <img
                    src={image.src}
                    alt={`General Aarya Project Image ${index + 1}`}
                    style={{
                      padding: "10px",
                      width: "100%",
                      height: "auto",
                      borderRadius: "0px",
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                    }}
                    onClick={() => openImageInFullScreen(image.src)}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* General Marina Club Bay Carousel */}
      <div className="gallery-carousel py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            General Marina Club Bay Project Gallery
          </h2>
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: "0px",
              backgroundColor: "#f9f9f9",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Slider {...settings}>
              {[asset("/General Marina Club Bay/IMG_4308.jpg"), asset("/General Marina Club Bay/IMG_4309.jpg"), asset("/General Marina Club Bay/IMG_4310.jpg"), asset("/General Marina Club Bay/IMG_4311.jpg"), asset("/General Marina Club Bay/IMG_4312.jpg")].map((image, index) => (
                <div key={index} style={{ padding: "10px" }}>
                  <img
                    src={image}
                    alt={`General Marina Club Bay Project Image ${index + 1}`}
                    style={{
                      padding: "10px",
                      width: "100%",
                      height: "auto",
                      borderRadius: "0px",
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                    }}
                    onClick={() => openImageInFullScreen(image)}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* Podium - Aarya Carousel */}
      <div className="gallery-carousel py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Podium - Aarya Project Gallery
          </h2>
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: "0px",
              backgroundColor: "#f9f9f9",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Slider {...settings}>
              {[asset("/Podium - Aarya/thumbnail_IMG_1901.jpg"), asset("/Podium - Aarya/thumbnail_IMG_1909.jpg"), asset("/Podium - Aarya/thumbnail_IMG_1910.jpg"), asset("/Podium - Aarya/thumbnail_IMG_1997.jpg"), asset("/Podium - Aarya/thumbnail_IMG_1998.jpg"), asset("/Podium - Aarya/thumbnail_IMG_2514.jpg"), asset("/Podium - Aarya/thumbnail_IMG_2515.jpg"), asset("/Podium - Aarya/thumbnail_IMG_2523.jpg"), asset("/Podium - Aarya/thumbnail_IMG_2541.jpg"), asset("/Podium - Aarya/thumbnail_IMG_2579.jpg")].map((image, index) => (
                <div key={index} style={{ padding: "10px" }}>
                  <img
                    src={image}
                    alt={`Podium - Aarya Project Image ${index + 1}`}
                    style={{
                      padding: "10px",
                      width: "100%",
                      height: "auto",
                      borderRadius: "0px",
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                    }}
                    onClick={() => openImageInFullScreen(image)}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

        {/* Jobsite pictures — same layout as other gallery carousels (`public/new/`) */}
        <div className="gallery-carousel py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Jobsite Project Gallery</h2>
            <div
              style={{
                maxWidth: "900px",
                margin: "0 auto",
                padding: "0px",
                backgroundColor: "#f9f9f9",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Slider {...settings}>
                {recentGalleryImages.map((src, index) => (
                  <div key={src} style={{ padding: "10px" }}>
                    <img
                      src={src}
                      alt={`Jobsite picture ${index + 1}`}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      style={{
                        padding: "10px",
                        width: "100%",
                        height: "auto",
                        maxHeight: "380px",
                        objectFit: "cover",
                        borderRadius: "0px",
                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                      }}
                      onClick={() => openImageInFullScreen(src)}
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>

        {/* Residential Projects */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Residential Projects</h2>
              <p className="text-xl text-muted-foreground">Beautiful concrete work for Florida homeowners</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center">
                  <img
                    src={asset("/stamped-concrete-driveway-home.png")}
                    alt="Stamped Concrete Driveway"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Stamped Driveway - Jacksonville</h3>
                  <p className="text-muted-foreground mb-3">
                    Custom stamped concrete driveway with decorative border and integrated walkway design.
                  </p>
                  <div className="text-sm text-secondary">Stamped Concrete • Decorative Borders</div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center">
                  <img
                    src={asset("/pool-deck-concrete-patio-outdoor-living.png")}
                    alt="Pool Deck and Patio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Pool Deck - Fort Lauderdale</h3>
                  <p className="text-muted-foreground mb-3">
                    Slip-resistant pool deck with integrated patio area and decorative concrete features.
                  </p>
                  <div className="text-sm text-secondary">Pool Decks • Patio Construction</div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center">
                  <img
                    src={asset("/residential-foundation-concrete.png")}
                    alt="Residential Foundation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Custom Home - Naples</h3>
                  <p className="text-muted-foreground mb-3">
                    Complete foundation system for luxury custom home with integrated utility connections.
                  </p>
                  <div className="text-sm text-secondary">Foundations • Custom Homes</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Create Your Next Project?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let us bring the same quality and craftsmanship to your concrete construction project. Contact us today
              for a consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
                <Link href="/contact">Get Your Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Link href="tel:(352) 234-4191">Call (352) 234-4191</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Image Modal"
        ariaHideApp={false} // Temporarily disable app element requirement
        style={{
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "-50%",
            transform: "translate(-50%, -50%)",
            padding: "0",
            border: "none",
            background: "transparent",
          },
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.75)",
          },
        }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close image"
          className="absolute top-2 right-2 z-10 rounded-full bg-black/75 px-3 py-1 text-xl text-white"
        >
          ×
        </button>
        {currentImage && (
          <img
            src={currentImage}
            alt="Full Screen Image"
            style={{
              display: "block",
              width: "auto",
              height: "auto",
              maxWidth: "calc(100vw - 64px)",
              maxHeight: "calc(100dvh - 64px)",
              objectFit: "contain",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.5)",
            }}
          />
        )}
      </Modal>
    </>
  )
}
