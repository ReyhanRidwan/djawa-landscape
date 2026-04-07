import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageCircle, CheckCircle2, MapPin, Instagram, Phone, Mail, Leaf, TreePine, Droplets, LayoutGrid, Fence, Info, Star, ArrowRight } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-primary' : 'text-white'}`}>
          DJAWA <span className={isScrolled ? 'text-primary-light' : 'text-accent'}>LANDSCAPE</span>
        </div>
        <div className={`hidden md:flex space-x-8 font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
          <a href="#home" className="hover:text-primary-light transition-colors">Beranda</a>
          <a href="#about" className="hover:text-primary-light transition-colors">Tentang</a>
          <a href="#services" className="hover:text-primary-light transition-colors">Layanan</a>
          <a href="#portfolio" className="hover:text-primary-light transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-primary-light transition-colors">Kontak</a>
        </div>
        <a 
          href="https://wa.me/628123456789" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-primary hover:bg-primary-light text-white px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105"
        >
          Konsultasi Gratis
        </a>
      </div>
    </nav>
  );
};

const SLIDES = [
  {
    image: "https://dpa79oyyyfxcd.cloudfront.net/laravel/design/20b70250-67fa-43ee-a247-41a22a23dd0f.png",
    subtitle: "Landscape",
    title: "Taman Impian Anda",
    description: "Solusi kreatif untuk kenyamanan hunian Anda."
  },
  {
    image: "https://platinumadisentosa.com/wp-content/uploads/2025/02/Ternyata-Begini-Cara-Membuat-Kolam-Ikan-Ideal-dan-Nyaman-1536x864.jpg",
    subtitle: "Kolam Koi",
    title: "Keindahan Air",
    description: "Desain modern untuk ketenangan jiwa."
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Layer - Optimized with simple opacity crossfade */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${current === idx ? 'opacity-100' : 'opacity-0'}`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}
      
      {/* Content Layer */}
      <div className="container mx-auto h-full px-6 flex items-center relative z-10">
        <div className="hidden lg:block lg:w-1/2" />
        
        <div className="w-full lg:w-1/2 text-center lg:text-left text-white relative min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.33, 1, 0.68, 1]
              }}
              className="w-full will-change-transform"
            >
              <h4 className="text-accent font-medium tracking-[0.3em] uppercase mb-4 text-sm md:text-base">
                {SLIDES[current].subtitle}
              </h4>
              <h1 className="text-5xl md:text-7xl font-medium mb-6 leading-tight tracking-tight">
                {SLIDES[current].title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200 font-medium max-w-md mx-auto lg:mx-0">
                {SLIDES[current].description}
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a 
                  href="#services" 
                  className="bg-primary hover:bg-primary-light text-white px-8 py-3 rounded-full font-medium transition-all flex items-center justify-center gap-2 border border-white/10 shadow-lg"
                >
                  Layanan <ArrowRight size={18} />
                </a>
                <a 
                  href="#portfolio" 
                  className="bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-full font-medium transition-all"
                >
                  Portfolio
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all ${current === idx ? 'bg-primary w-8' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://instagram.fcgk33-1.fna.fbcdn.net/v/t1.15752-9/657762933_1420976045996876_5059208154390473513_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&ccb=7-5&_nc_sid=fc17b8&efg=eyJxZV9ncm91cHMiOlsiaWdkX2Jlc3RfZWZmb3J0X2ltYWdlOnRlc3QiXX0%3D&_nc_ohc=O6tSPjPnyDoQ7kNvwH16T7I&_nc_oc=AdpGZutdkhBO1X8ULfDbeJqJHoMBkqUV3Q854IqfEIOOycw3co2f74W7zvGPPNtzh580WI95fvj1KTApetXfLzqh&_nc_zt=23&_nc_ht=instagram.fcgk33-1.fna&_nc_ss=7a3a8&oh=03_Q7cD5AGfORrlpbuslnilOZTEdSqMO_V0zw72eOlQTQJjXpK0pQ&oe=69FB3AEC" 
                alt="About Djawa Landscape" 
                className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-primary text-white p-8 rounded-2xl hidden md:block shadow-xl">
                <div className="text-4xl font-bold mb-1">10+</div>
                <div className="text-sm uppercase tracking-wider">Tahun Pengalaman</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Tentang Kami</h4>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">DJAWA LANDSCAPE: Solusi Hijau untuk Hunian Modern</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              DJAWA LANDSCAPE adalah penyedia jasa landscape profesional yang berdedikasi untuk menciptakan ruang terbuka hijau yang indah dan fungsional. Kami percaya bahwa setiap rumah berhak memiliki sudut alam yang menenangkan.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Jasa Desain & Pembuatan Taman</h5>
                  <p className="text-gray-600 text-sm">Mulai dari konsep minimalis hingga tropis yang rimbun.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Perawatan Taman Berkala</h5>
                  <p className="text-gray-600 text-sm">Memastikan taman Anda tetap subur dan rapi sepanjang tahun.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Custom Sesuai Kebutuhan</h5>
                  <p className="text-gray-600 text-sm">Desain yang disesuaikan dengan budget dan karakter bangunan Anda.</p>
                </div>
              </div>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
              Pelajari Lebih Lanjut <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Taman Minimalis",
      icon: <Leaf />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/658372854_1669863117531731_3178817597552396113_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=9f807c&_nc_ohc=QnPadBH4fsMQ7kNvwFGklQf&_nc_oc=AdpsexyLgpye-M8H7Y3dLhLAvZ0Td_ma09ZyFDGGVk2B7En_eg2xr92JnUTizyq1-Y9OL_PDSp17VTSNvu3h2Ukp&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AHJqVj7fNrpj-Neq68ZhUfGZWd0nR0n8oSwJw7VEqyB0Q&oe=69F72CB0",
      desc: "Desain taman bersih dan modern yang memaksimalkan lahan terbatas dengan estetika tinggi."
    },
    {
      title: "Taman Tropis",
      icon: <TreePine />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/658917299_1254254786860905_4129162894248003456_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=9f807c&_nc_ohc=K7J2P7Xd0TcQ7kNvwEmK3e3&_nc_oc=AdqizmnX7TZtC0wysxB92RVzme--Q81VphT0C5dw7LUREaGdzfJDX0XQj_aIRyw6g-OpIM8iE2UTIZ9nwq-u0UKe&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AFIJq2BOcWsY3XqVLDr1fdW1C5MTDabEFM4OVBhREN_FA&oe=69F75328",
      desc: "Hadirkan suasana hutan tropis yang rimbun dan sejuk tepat di halaman rumah Anda."
    },
    {
      title: "Taman Kering",
      icon: <Info />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/661444452_823178730279611_7379588697716753328_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=9f807c&_nc_ohc=IYxytN_cILoQ7kNvwFQ1kSC&_nc_oc=Adp0UMUqyX2-4zJldkvNyXdW5pytlW0QZy5Ioy5CozWzhL3BzThUlNwIjeBYHUfVBiof_5GNt41w076pwzRKVc3w&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AEroGxtv1QMAH_mDychaCJ2YztBIwnkelbPC0KIcw0wBg&oe=69F73EE8",
      desc: "Solusi taman rendah perawatan dengan perpaduan batu alam dan tanaman sukulen."
    },
    {
      title: "Vertical Garden",
      icon: <LayoutGrid />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/661542538_2814491302258261_7081437908575069863_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=9f807c&_nc_ohc=dOhvMHK4hU4Q7kNvwGWYoLu&_nc_oc=AdrfHAAPb1H_gbfUSxpzDx67EmUekwvcv-1DzbJZ2TfyqupLINdaop2q31E1IvsnnwGh_OFwA7Ju4VCY-8IV8Ja0&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AE9JjZlZ97gz4kjze1xQJ5DZeuqubMl9jCR4lJqD9fMYA&oe=69F72DA9",
      desc: "Manfaatkan dinding kosong menjadi taman vertikal yang indah dan menyegarkan udara."
    },
    {
      title: "Kolam Hias / Air Mancur",
      icon: <Droplets />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/658327752_957342713534054_186065741987715165_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=y1PppfLH7zwQ7kNvwEu04nx&_nc_oc=AdqfarvT4MlFzROGfFzC2LcbmWkBxbC7rjoKxiZrBiqVrnpcHOUsjlqvAVQ7HQe0I9GkVgcVdY8KpVafKN9zEhhB&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AE71vZv7x2HW-16ws4GbC-Hj_eK2p8pP5GNTpAGMJZpmQ&oe=69F73AB7",
      desc: "Elemen air yang memberikan efek relaksasi dan suara gemericik yang menenangkan."
    },
    {
      title: "Gazebo & Hardscape",
      icon: <Fence />,
      image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/664731380_1857324728309573_836257247417149924_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=9f807c&_nc_ohc=EC50d4os7eYQ7kNvwGGxkBv&_nc_oc=Adqz2lZI60sgg0OkkO8t9YsuA9NYJfgFywTNcbCWAdvwKyJbqeR8RF7GyhR2ytkpTNs8262oo-ct87D-m6k0dl-m&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AHQPb9k9trKg5ahicICWFjgEyjYpOwhvFVSVftFzlkpNA&oe=69F747BF",
      desc: "Pembangunan gazebo, jalan setapak, dan elemen keras lainnya untuk melengkapi taman."
    }
  ];

  return (
    <section id="services" className="py-24 bg-earth/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Layanan Kami</h4>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Solusi Lengkap untuk Kebutuhan Landscape Anda</h2>
          <p className="text-gray-600">Dari perencanaan hingga pemeliharaan, kami menangani setiap detail untuk memastikan taman Anda tumbuh dengan sempurna.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-primary text-white p-3 rounded-xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a href="#contact" className="text-primary font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  Konsultasi Sekarang <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('Semua');
  
  const categories = ['Semua', 'Minimalis', 'Tropis', 'Vertical Garden', 'Kolam Hias', 'Hardscape'];
  
  const items = [
    { id: 1, category: 'Minimalis', image: "https://instagram.fcgk33-1.fna.fbcdn.net/v/t1.15752-9/657762933_1420976045996876_5059208154390473513_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&ccb=7-5&_nc_sid=fc17b8&efg=eyJxZV9ncm91cHMiOlsiaWdkX2Jlc3RfZWZmb3J0X2ltYWdlOnRlc3QiXX0%3D&_nc_ohc=O6tSPjPnyDoQ7kNvwH16T7I&_nc_oc=AdpGZutdkhBO1X8ULfDbeJqJHoMBkqUV3Q854IqfEIOOycw3co2f74W7zvGPPNtzh580WI95fvj1KTApetXfLzqh&_nc_zt=23&_nc_ht=instagram.fcgk33-1.fna&_nc_ss=7a3a8&oh=03_Q7cD5AGfORrlpbuslnilOZTEdSqMO_V0zw72eOlQTQJjXpK0pQ&oe=69FB3AEC", title: "Taman Minimalis Modern" },
    { id: 2, category: 'Tropis', image: "https://instagram.fcgk33-1.fna.fbcdn.net/v/t1.15752-9/664112044_1107238804917949_4962049671179376389_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=109&ccb=7-5&_nc_sid=fc17b8&efg=eyJxZV9ncm91cHMiOlsiaWdkX2Jlc3RfZWZmb3J0X2ltYWdlOnRlc3QiXX0%3D&_nc_ohc=q09EhcFDU0gQ7kNvwEkUf_M&_nc_oc=AdrD7Wz0RonDOUdzNLsssPcnRZt-d9h60EWfaOsQNocKPSqXCeObzPbG0eEONtQ2Y1Cn56cBwwESgHScNX1wgD9E&_nc_zt=23&_nc_ht=instagram.fcgk33-1.fna&_nc_ss=7a3a8&oh=03_Q7cD5AFYE84WEvD9ZMS6MIWAagPzd7NpkKB5UCJqsrozG2gWOw&oe=69FB1446", title: "Resort Tropis di Rumah" },
    { id: 3, category: 'Minimalis', image: "https://instagram.fcgk33-1.fna.fbcdn.net/v/t1.15752-9/659650849_2908540809509293_3257047460079622925_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=104&ccb=7-5&_nc_sid=fc17b8&efg=eyJxZV9ncm91cHMiOlsiaWdkX2Jlc3RfZWZmb3J0X2ltYWdkX2Jlc3RfZWZmb3J0X2ltYWdlOnRlc3QiXX0%3D&_nc_ohc=TUfHFFOWgKEQ7kNvwF_7-WW&_nc_oc=AdrGSW-6JWg1tENjLe2a2oE8TNP5YPAZm0-s3RVndrjoLejKG4QE_M8gmFrOTXpXtv6p6Zj94OWlBWUoCvp6YoU2&_nc_zt=23&_nc_ht=instagram.fcgk33-1.fna&_nc_ss=7a3a8&oh=03_Q7cD5AFFRQqyENBEFTny3IDGz0LPoIHmJsUfewBtFgR7TZZKNA&oe=69FB2A88", title: "Taman Belakang Estetik" },
    { id: 4, category: 'Minimalis', image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/658372854_1669863117531731_3178817597552396113_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=9f807c&_nc_ohc=QnPadBH4fsMQ7kNvwFGklQf&_nc_oc=AdpsexyLgpye-M8H7Y3dLhLAvZ0Td_ma09ZyFDGGVk2B7En_eg2xr92JnUTizyq1-Y9OL_PDSp17VTSNvu3h2Ukp&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AHJqVj7fNrpj-Neq68ZhUfGZWd0nR0n8oSwJw7VEqyB0Q&oe=69F72CB0", title: "Minimalis Zen" },
    { id: 5, category: 'Dry Garden', image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/661444452_823178730279611_7379588697716753328_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=9f807c&_nc_ohc=IYxytN_cILoQ7kNvwFQ1kSC&_nc_oc=Adp0UMUqyX2-4zJldkvNyXdW5pytlW0QZy5Ioy5CozWzhL3BzThUlNwIjeBYHUfVBiof_5GNt41w076pwzRKVc3w&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AEroGxtv1QMAH_mDychaCJ2YztBIwnkelbPC0KIcw0wBg&oe=69F73EE8", title: "Taman Kering Modern" },
    { id: 6, category: 'Vertical Garden', image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/661542538_2814491302258261_7081437908575069863_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=9f807c&_nc_ohc=dOhvMHK4hU4Q7kNvwGWYoLu&_nc_oc=AdrfHAAPb1H_gbfUSxpzDx67EmUekwvcv-1DzbJZ2TfyqupLINdaop2q31E1IvsnnwGh_OFwA7Ju4VCY-8IV8Ja0&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AE9JjZlZ97gz4kjze1xQJ5DZeuqubMl9jCR4lJqD9fMYA&oe=69F72DA9", title: "Dinding Hijau Vertikal" },
    { id: 7, category: 'Kolam Hias', image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/658327752_957342713534054_186065741987715165_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=y1PppfLH7zwQ7kNvwEu04nx&_nc_oc=AdqfarvT4MlFzROGfFzC2LcbmWkBxbC7rjoKxiZrBiqVrnpcHOUsjlqvAVQ7HQe0I9GkVgcVdY8KpVafKN9zEhhB&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AE71vZv7x2HW-16ws4GbC-Hj_eK2p8pP5GNTpAGMJZpmQ&oe=69F73AB7", title: "Kolam Koi Eksklusif" },
    { id: 8, category: 'Hardscape', image: "https://scontent.xx.fbcdn.net/v/t1.15752-9/664731380_1857324728309573_836257247417149924_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=9f807c&_nc_ohc=EC50d4os7eYQ7kNvwGGxkBv&_nc_oc=Adqz2lZI60sgg0OkkO8t9YsuA9NYJfgFywTNcbCWAdvwKyJbqeR8RF7GyhR2ytkpTNs8262oo-ct87D-m6k0dl-m&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AHQPb9k9trKg5ahicICWFjgEyjYpOwhvFVSVftFzlkpNA&oe=69F747BF", title: "Gazebo & Decking Kayu" }
  ];

  const filteredItems = filter === 'Semua' ? items : items.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Portfolio</h4>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Galeri Proyek Pilihan Kami</h2>
          
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="masonry-grid"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group overflow-hidden rounded-xl aspect-[4/3]"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-white font-bold text-xl">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Advantages = () => {
  const points = [
    { title: "Konsultasi & Survey Gratis", desc: "Kami datang ke lokasi Anda untuk survey dan memberikan konsultasi desain tanpa biaya." },
    { title: "Desain Sesuai Budget", desc: "Solusi landscape fleksibel yang dapat disesuaikan dengan anggaran yang Anda miliki." },
    { title: "Tim Profesional", desc: "Dikerjakan oleh tenaga ahli berpengalaman yang mengutamakan kualitas dan estetika." },
    { title: "Pengerjaan Tepat Waktu", desc: "Manajemen proyek yang rapi memastikan pengerjaan selesai sesuai jadwal yang disepakati." }
  ];

  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest mb-4">Mengapa Memilih Kami</h4>
            <h2 className="text-4xl font-bold mb-8">Keunggulan Layanan DJAWA LANDSCAPE</h2>
            <div className="space-y-8">
              {points.map((point, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="bg-white/10 p-3 rounded-full h-fit">
                    <CheckCircle2 className="text-accent" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                    <p className="text-white/70 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://platinumadisentosa.com/wp-content/uploads/2025/02/Ternyata-Begini-Cara-Membuat-Kolam-Ikan-Ideal-dan-Nyaman-1536x864.jpg" 
              alt="Professional Team" 
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Budi Santoso", location: "Jakarta Selatan", text: "Hasil pengerjaan taman minimalisnya sangat rapi. Timnya komunikatif dan desainnya sesuai dengan keinginan saya. Sangat direkomendasikan!" },
    { name: "Siska Amelia", location: "Bogor", text: "Kolam koi buatan Djawa Landscape benar-benar mengubah suasana rumah jadi lebih tenang. Sistem filtrasinya bagus, air tetap jernih." },
    { name: "Hendra Wijaya", location: "Tangerang", text: "Vertical garden di kantor kami jadi pusat perhatian. Perawatannya juga mudah karena sudah dipasang sistem otomatis." }
  ];

  return (
    <section className="py-24 bg-earth/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Testimoni</h4>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Apa Kata Klien Kami</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg relative">
              <div className="text-accent mb-4 flex">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{rev.text}"</p>
              <div>
                <h5 className="font-bold text-gray-900">{rev.name}</h5>
                <p className="text-gray-400 text-sm">{rev.location}</p>
              </div>
              <div className="absolute top-8 right-8 text-primary/10">
                <Star size={48} fill="currentColor" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Konsultasi", desc: "Hubungi kami via WhatsApp untuk diskusi awal." },
    { title: "Survey Lokasi", desc: "Tim kami akan datang untuk mengukur dan survey lahan." },
    { title: "Desain & Penawaran", desc: "Kami buatkan konsep desain dan rincian biaya." },
    { title: "Pengerjaan", desc: "Proses eksekusi taman oleh tim profesional kami." },
    { title: "Finishing", desc: "Pengecekan akhir dan serah terima hasil pekerjaan." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Cara Kerja</h4>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Proses Pengerjaan Kami</h2>
        </div>
        <div className="relative">
          {/* Line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-primary/10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl border-4 border-white">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://dpa79oyyyfxcd.cloudfront.net/laravel/design/20b70250-67fa-43ee-a247-41a22a23dd0f.png)' }}
      >
        <div className="absolute inset-0 bg-primary/90" />
      </div>
      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">Wujudkan Taman Impian Anda Sekarang</h2>
        <p className="text-xl mb-12 text-white/80 max-w-2xl mx-auto">
          Konsultasikan kebutuhan landscape Anda dengan tim ahli kami. Kami siap memberikan solusi terbaik untuk hunian Anda.
        </p>
        <a 
          href="https://wa.me/628123456789" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-accent hover:bg-accent/90 text-white px-12 py-5 rounded-full font-bold text-xl transition-all shadow-2xl inline-flex items-center gap-3"
        >
          <MessageCircle size={28} /> Chat via WhatsApp
        </a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-6">
              DJAWA <span className="text-accent">LANDSCAPE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Penyedia jasa landscape profesional dengan fokus pada kualitas, estetika, dan kepuasan klien. Melayani wilayah Jabodetabek dan sekitarnya.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Layanan</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Taman Minimalis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Taman Tropis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vertical Garden</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kolam Koi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hardscape</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Navigasi</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Kontak</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Kontak Kami</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0" size={20} />
                <span>Jabodetabek & Jawa Barat</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <span>+62 812-3456-789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <span>info@djawalandscape.id</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-10 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} DJAWA LANDSCAPE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingWA = () => {
  return (
    <a 
      href="https://wa.me/628123456789" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce"
    >
      <MessageCircle size={32} />
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Advantages />
      <Portfolio />
      <Testimonials />
      <Process />
      <CTA />
      <Footer />
      <FloatingWA />
    </div>
  );
}
