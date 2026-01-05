import { IoArrowForward } from "react-icons/io5"


const About = () => {
  return (
    <div className="text-white md:flex overflow-hidden items-center md:justify-center md:flex-wrap bg-black shadow-xl
    mx-0 md:mx-20 bg-opacity-39 rounded-lg p-12">
        <div>
            <h2 className="text-2xl md:text-4xl font-bold">About</h2>
            <div className="md:flex flex-wrap flex-col md:flex-row items-center">
                <img className="md:h-80" src="https://imgs.search.brave.com/-PRfe9xZqqBmTGP0akP6FdD3LoViDk4dmZRnvoSvkzk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4z/ZC5pY29uc2NvdXQu/Y29tLzNkL3ByZW1p/dW0vdGh1bWIvbWFs/ZS1jaGFyYWN0ZXIt/c2l0dGluZy1vbi1j/aGFpci1hbmQtdXNp/bmctbGFwdG9wLTNk/LWljb24tcG5nLWRv/d25sb2FkLTM4NTU2/NzcucG5n" 
                alt="About img" />
                
                <ul>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1' />

                        <span className='w-96'>
                          <h1 className='text-xl md:text-2xl font-semibold leading-normal'>
                            FrontEnd + React Developer
                          </h1>
                          <p className='text-sm md:text-md leading-tight'>I'm a frontend developer passionate about React and modern web development.
                            I enjoy learning new technologies and building real-world projects that improve user experience and performance.</p>
                        </span>
                    </div>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1' />

                        <span className='w-96'>
                          <h1 className='text-xl md:text-2xl font-semibold leading-normal'>
                            DSA + Coding Oriented
                          </h1>
                          <p className='text-sm md:text-md leading-tight'>I actively practice Data Structures and Algorithms to strengthen my problem-solving skills.
                            I enjoy breaking down complex problems and implementing optimized solutions using core programming concepts.</p>
                        </span>
                    </div>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1' />

                        <span className='w-96'>
                          <h1 className='text-xl md:text-2xl font-semibold leading-normal'>
                            BackEnd Learner
                          </h1>
                          <p className='text-sm md:text-md leading-tight'>Along with frontend development, I'm learning backend technologies to become a full-stack developer.
                            I enjoy understanding how APIs, databases, and server-side logic power modern web applications.</p>
                        </span>
                    </div>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default About