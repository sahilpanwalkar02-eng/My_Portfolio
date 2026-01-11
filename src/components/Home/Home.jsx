import TextChange from "../TextChange";

const Home = () => {
  return (
    <section
      id="home"
      className='text-white flex flex-col md:flex-row w-full justify-between items-center p-10 md:p-20'
    >
      <div className='md:w-2/4 md:pt-10'>
        <h1 className='text-3xl md:text-6xl font-bold leading-normal tracking-tighter'>
          <TextChange />
        </h1>

        <p className='text-sm md:text-2xl tracking-tight mt-4'>
          a web development enthusiast continuously learning and building modern web projects.
        </p>

        <div className='flex gap-4 mt-6'>
          <a
            href='/Sahil_Resume.pdf'
            download
            className='text-white py-2 px-4 text-sm md:text-lg font-semibold rounded-3xl bg-[#465697] transition-all duration-300 hover:opacity-85 hover:scale-105'
          >
            Download Resume
          </a>

          <a
            href='#Projects'
            className='text-white py-2 px-4 text-sm md:text-lg font-semibold rounded-3xl border border-gray-400 transition-all duration-300 hover:bg-white hover:text-black hover:scale-105'
          >
            View Projects
          </a>
        </div>

        <div className='flex gap-6 mt-6 text-lg'>
          <a href='https://leetcode.com/u/Sahil_02122004/' target='_blank' className='hover:opacity-75'>
            LeetCode
          </a>
          <a href='https://www.geeksforgeeks.org/profile/sahil1soty' target='_blank' className='hover:opacity-75'>
            GFG
          </a>
        </div>
      </div>

      <div className='mt-10 md:mt-0'>
        <img
          className='w-64 md:w-96'
          src='https://imgs.search.brave.com/ltz8dQ-j5yUrIj_O0DCxB-TzppI-opKeq5SC4A2ukxk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/Nzg1Lzc2Ny9zbWFs/bC8zZC1tYWxlLWNo/YXJhY3Rlci13b3Jr/aW5nLW9uLWEtbGFw/dG9wLWZyZWUtcG5n/LnBuZw'
          alt='Developer illustration'
        />
      </div>
    </section>
  );
};

export default Home;
