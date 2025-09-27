import React from 'react'

const Banner = () => {

    
    function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
    }


  return (
    <section id='banner' className="absolute">
        <div className="container">
            <h1>
                Ultrices ut etiam vulputate ante congue jokichn na
                <span> Lorem Ipsum</span>
            </h1>
            <div className="buttons">
                <a
                    href='#'
                    className={classNames(
                      'bg-blue-600 hover:bg-blue-700 text-white',
                      'rounded-md px-6 py-3 text-base font-medium transition-colors duration-200',
                    )}
                  >
                    Learn More
                  </a>
                <a
                    href='#'
                    className={classNames(
                      'bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900',
                      'rounded-md px-6 py-3 text-base font-medium transition-colors duration-200',
                    )}
                  >
                    Watch Video
                  </a>
            </div>
        </div>
    </section>
  )
}

export default Banner