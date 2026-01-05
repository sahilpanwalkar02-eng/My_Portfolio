import TextChange from "../TextChange"

const Home = () => {
  return (
    <div className='text-white flex flex-col md:flex-row w-full justify-between items-center p-10 md:p-20'>
      <div className='md:w-2/4 md:pt-10'>
        <h1 className='text-3xl md:text-6xl font-bold leading-normal tracking-tighter'>
          <TextChange />
        </h1>

        <p className='text-sm md:text-2xl tracking-tight mt-4'>
          a web development enthusiast continuously learning and building modern web projects.
        </p>

        <button
          className='mt-5 md:mt-10 text-white py-2 px-3 text-sm md:text-lg
          md:py-2 md:px-4 transition-all duration-300 hover:opacity-85
          hover:scale-105 font-semibold rounded-3xl bg-[#465697]'
        >
          Contact Me
        </button>
      </div>

      <div className='mt-10 md:mt-0'>
        <img
          className='w-64 md:w-96'
          src='https://imgs.search.brave.com/ltz8dQ-j5yUrIj_O0DCxB-TzppI-opKeq5SC4A2ukxk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/Nzg1Lzc2Ny9zbWFs/bC8zZC1tYWxlLWNo/YXJhY3Rlci13b3Jr/aW5nLW9uLWEtbGFw/dG9wLWZyZWUtcG5n/LnBuZw'
          alt='Developer illustration'
        />
      </div>
    </div>
  )
}

export default Home
