import React, { useEffect, useState } from 'react'
import { PawPrint, PersonStanding, Play, Dog, ShieldPlus, CalendarCog } from 'lucide-react'
import breedsBig from '../assets/breed-dog.jpg';
import bsa from '../assets/bs1.jpg'
import bsb from '../assets/bs2.jpg'
import bsc from '../assets/bs3.jpg'
import bsd from '../assets/bs4.jpg'
import ad1 from '../assets/ad1.jpg'
import adop from '../assets/adoption.jpg'
function Index() {

  const [count, setCount] = useState(0);
  const[pcount, setPcount]= useState(0);

  useEffect(() => {
    if (count >= 200) return; // stop if count is already at or above 200

    const interval = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount >= 200) {
          clearInterval(interval);
          return prevCount;
        }
        return prevCount + 1;
      });
    }, 100);

    // Cleanup interval on unmount or when count changes
    return () => clearInterval(interval);
  }, [count]);

   useEffect(() => {
    if (count >= 600) return; // stop if count is already at or above 200

    const interval = setInterval(() => {
      setPcount((prevPcount) => {
        if (prevPcount >= 600) {
          clearInterval(interval);
          return prevPcount;
        }
        return prevPcount + 1;
      });
    }, 100);

    // Cleanup interval on unmount or when count changes
    return () => clearInterval(interval);
  }, [count]);


  return (
    <div className=''>

      <div className='index   flex items-center'>
        <div className='w-150 p-10 text-white mx-10'>
          <h1 className=' text-white font-bold text-6xl'>Best Friend for Your Best Time</h1>
          <p className='mb-4 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus omnis natus in quae aut suscipit incidunt unde eius, assumenda praesentium est vitae a earum soluta amet qui nostrum quod dolor.</p>
          <button className='bg-amber-500 border-none outline-none rounded-xl m-4 px-6 py-4 text-2xl flex gap-2' >Contact us<PawPrint /></button>
        </div>
      </div>

      <section className='card flex justify-center gap-6 items-center relative '>
        <div className='p-5 rounded-2xl relative -top-14' >
          {/* Animated wrapper: icon + text */}
          <div className='transition transform duration-300 hover:-translate-y-2'>

            {/* Icon */}
            <div className='w-15 h-15 bg-amber-500 ml-24 p-4 rounded-full flex justify-center items-center text-2xl '>
              <PawPrint className='text-white' size={90} />
            </div>

            {/* Text Content */}
            <h1 className='text-3xl font-semibold ml-10 p-2 my-2'>Dog Adoption</h1>
            <p className='px-4'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur recusandae aspernatur explicabo
            </p>
            <a href="" className='text-amber-500 ml-20 pt-6 text-xl block'>Learn More--</a>

          </div>
        </div>


        <div className='p-2 rounded-2xl shadow-lg relative bg-white -top-16'>
          {/* Animated wrapper: Icon + Text */}
          <div className='transform transition duration-300 hover:-translate-y-2'>

            {/* Icon */}
            <div className='w-15 h-15 bg-amber-500 ml-34 p-4 rounded-full flex justify-center items-center text-2xl '>
              <PawPrint className='text-white' size={90} />
            </div>

            {/* Text Content */}
            <h1 className='text-3xl font-semibold ml-10 p-2 my-2'>Dog Breeding</h1>
            <p className='px-4'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur recusandae aspernatur explicabo
            </p>
            <a href="" className='text-amber-500 ml-20 mt-8 mb-14 text-xl block'>Learn More--</a>

          </div>
        </div>





        <div className='p-5 rounded-2xl relative -top-14' >
          {/* Animated wrapper: icon + text */}
          <div className='transition transform duration-300 hover:-translate-y-2'>

            {/* Icon */}
            <div className='w-15 h-15 bg-amber-500 ml-24 p-4 rounded-full flex justify-center items-center text-2xl '>
              <PawPrint className='text-white' size={90} />
            </div>

            {/* Text Content */}
            <h1 className='text-3xl font-semibold ml-10 p-2 my-2'>Dog Shelter</h1>
            <p className='px-4'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur recusandae aspernatur explicabo
            </p>
            <a href="" className='text-amber-500 ml-20 pt-6 text-xl block'>Learn More--</a>

          </div>
        </div>

      </section>

      <div className='popular flex justify-center items-center'>
        <div className='w-200 p-20 m-5'>
          <h1 className='text-6xl font-bold text-center'>Popular Dog Breeds</h1>
          <p className=' text-gray-400 m-4 text-center'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vel ea facere voluptates, alias adipisci fugit assumenda fuga praesentium, non ipsam voluptate esse molestiae dignissimos asperiores excepturi dolores fugiat a animi!</p>
        </div>
      </div>
      <div className='dog-img flex justify-center items-center relative'>
        <img src={breedsBig} alt="" className='h-200 ' />

        <div className='absolute bg-amber-700 w-40 h-40 top-16 right-25 rounded-full'>
          <p className='text-amber-500 absolute top-10 right-34'><PawPrint size={170} fill='orange' /></p>
          <img src={bsa} alt="" className='rounded-full w-40 h-40 relative' />
          <div className='bg-[#0e0e0eae]  absolute top-1/30  rounded-full w-40 h-40 flex justify-center items-center smallimg'>
            <h1 className='text-white text-center text-2xl font-semibold'>Golden Retriever</h1>
          </div>
        </div>

        <div className='absolute bg-amber-700 w-40 h-40 top-26 left-55 rounded-full'>
          <p className='text-amber-500 absolute top-10 right-34'><PawPrint size={160} fill='orange' /></p>
          <img src={bsb} alt="" className='rounded-full w-40 h-40 relative' />
          <div className='bg-[#0e0e0eae]  absolute top-1/30  rounded-full w-40 h-40 flex justify-center items-center smallimg '>
            <h1 className='text-white text-2xl font-semibold'>Akita</h1>
          </div>
        </div>,
        <div className='absolute bg-amber-700 w-40 h-40 bottom-54 right-50 rounded-full'>
          <p className='text-amber-500 absolute top-10 right-34'><PawPrint size={170} fill='orange' /></p>
          <img src={bsc} alt="" className='rounded-full w-40 h-40 relative' />
          <div className='bg-[#0e0e0eae]  absolute top-1/30  rounded-full w-40 h-40 flex justify-center items-center smallimg '>
            <h1 className='text-white text-2xl font-semibold'>Labrador</h1>
          </div>
        </div>  <div className='absolute bg-amber-700 w-40 h-40 bottom-20 left-120 rounded-full'>
          <p className='text-amber-500 absolute top-10 right-34'><PawPrint size={170} fill='orange' /></p>
          <img src={bsd} alt="" className='rounded-full w-40 h-40 relative' />
          <div className='bg-[#0e0e0eae]  absolute top-1/30  rounded-full w-40 h-40 flex justify-center items-center smallimg '>
            <h1 className='text-white text-2xl font-semibold'>Beagel</h1>
          </div>
        </div>
      </div>

      <section className='two flex justify-center items-center mt-11'>
        <div className='counts flex justify-center items-center gap-18 text-white text-2xl relative'>
          <div className=''>
            <PersonStanding size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{pcount}+</h1>
            <p>Participant</p>
          </div>

          <div className=''>
            <Dog size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{count}+</h1>
            <p>Dog Adopted</p>
          </div>
          <div>
            <CalendarCog size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{count}+</h1>
            <p>Experienced Breeder</p>
          </div>
          <div>
            <ShieldPlus size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{pcount}+</h1>
            <p>Year Experience</p>
          </div>
        </div>
      </section>

   {/* ================= ADOPTION SECTION ================= */}

<section className="mt-2 pt-4 px-8">
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

    {/* ───────── HERO CARD (LEFT BIG) ───────── */}
    <div className="relative rounded-3xl overflow-hidden min-h-[420px]  justify-center lg:col-span-2 ml-5">

      <img
        src={adop}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

      <div className="relative z-10 p-8 text-white">
        <div className="flex items-center mb-4">
          <div className="bg-amber-600 w-1 h-6 mr-2"></div>
          <h2 className="text-amber-500">Adoption</h2>
        </div>

        <h1 className="text-4xl font-bold mb-4">
          Available for Adoption
        </h1>

        <p className="text-white/80 mb-6 max-w-md">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Sequi voluptatibus non accusamus laboriosam!
        </p>

        <button className="bg-amber-500 hover:bg-amber-600 transition px-6 py-3 rounded-full text-lg flex items-center gap-2">
          See More <PawPrint />
        </button>
      </div>
    </div>


    {/* ───────── BOTTOM ROW (3 CARDS) ───────── */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:col-span-3">

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">
        <div className="h-52 overflow-hidden">
          <img src={ad1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="p-5">
          <h2 className="text-lg font-bold text-black">Luna</h2>
          <p className="text-amber-500 text-xs uppercase">Golden Retriever</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">
        <div className="h-52 overflow-hidden">
          <img src={bsc} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="p-5">
          <h2 className="text-lg font-bold text-black">Max</h2>
          <p className="text-amber-500 text-xs uppercase">Labrador</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">
        <div className="h-52 overflow-hidden">
          <img src={bsd} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="p-5">
          <h2 className="text-lg font-bold text-black">Bella</h2>
          <p className="text-amber-500 text-xs uppercase">Beagle</p>
        </div>
      </div>

    </div>

  </div>
</section>


      <section className='bg-gray-200 mt-10 '>
        <div className='flex justify-center items-center gap-18 py-28  px-14 mx-8'>
          <div>

            <div className='flex py-6'>
              <div className='bg-amber-600 mr-2 w-0.5 '>
              </div>
              <h2 className='text-amber-600'>Client Feedback</h2>
            </div>
            <h1 className='text-6xl font-bold'>Our Client Testimonial</h1>
            <p className='text-gray-500 mt-8'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non facere reiciendis animi, nam aliquam aspernatu voluptatum.</p>
          </div>
          <div className='bg-white p-5 rounded-xl shadow-2xl mt-20'>
            <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, officia? Amet, praesentium aliquid! Numquam, ea reprehenderit suscipit illo soluta placeat facilis ut mollitia qui saepe. Dolorem nam obcaecati quis facere?</h1>
          </div>
          <div className='bg-white p-5 rounded-xl shadow-2xl mt-20'>
            <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem repellat totam minus recusandae. Autem nulla incidunt a, atque repudiandae iste voluptatem ullam suscipit debitis asperiores alias fugit aspernatur itaque nobis?</h1>
          </div>
        </div>
      </section>

      <section className='woman flex justify-around items-center gap-6 relative'>
        <div className='w-1/2 text-2xl text-white absolute z-1'>
          <button className='bg-amber-500 rounded-full p-4 relative z-10 ring-animate-hover'>
            <Play size={60} fill='white' />
          </button>
        </div>


        <div className='text text-white font-bold ml-40 w-1/2 absolute -right-0'>
          <div className='flex py-6 text-xl'>
            <h2 className='text-amber-600'>Find Your Dog</h2>
            <div className='bg-amber-600 ml-2 w-0.5 '>
            </div>
          </div>
          <h1 className='text-6xl'>Dogs Are Not Our Whole Life, but They Make Our Life Whole</h1>
          <button className='bg-amber-500 border-none outline-none rounded-xl m-4 px-6 py-4 text-2xl flex gap-2'>Contact us<PawPrint /></button>
        </div>
      </section>


    </div>
  )
}

export default Index
