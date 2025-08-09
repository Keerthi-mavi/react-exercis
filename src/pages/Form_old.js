import React from 'react'

const Form = () => {
    return (
        <form className='grid grid-cols-1 md:grid-cols-2 mt-7 p-6 gap-6 m-36'>
            <div className='mb-2'>
                <label for="name" className="relative block border-b-2 border-gray-400">
                    <input
                        type="text"
                        id="name"
                        placeholder="Name"
                        className="peer w-full border-none bg-transparent pt-8 text-xl placeholder-transparent focus:outline-none"
                    />
                    <span
                        className="absolute left-0 top-2 text-xl text-gray-900 transition-all
               peer-placeholder-shown:top-8 peer-placeholder-shown:text-base
               peer-focus:-top-1 peer-focus:text-xl peer-focus:text-stone-600 peer-focus:mb-5"
                    >
                        Name
                    </span>
                </label>

            </div>
            <div className='mb-2'>
                <label for="Email" className="relative block border-b-2 border-gray-400">
                    <input
                        type="text"
                        id="email"
                        placeholder="Email"
                        className="peer w-full border-none bg-transparent pt-8 pb-1 text-xl placeholder-transparent focus:outline-none"
                    />
                    <span
                        className="absolute left-0 top-2 text-xl text-gray-900 transition-all
               peer-placeholder-shown:top-8 peer-placeholder-shown:text-base
               peer-focus:-top-1 peer-focus:text-xl peer-focus:text-stone-600 peer-focus:mb-5"
                    >
                        Email
                    </span>
                </label>

            </div>
            <div className='mb-2'>
                <label for="phone" className="relative block border-b-2 border-gray-400">
                    <input
                        type="text"
                        id="phone"
                        placeholder="Phone"
                        className="peer w-full border-none bg-transparent pt-8 pb-1 text-xl placeholder-transparent focus:outline-none"
                    />
                    <span
                        className="absolute left-0 top-2 text-xl text-gray-900 transition-all
               peer-placeholder-shown:top-8 peer-placeholder-shown:text-base
               peer-focus:-top-1 peer-focus:text-xl peer-focus:text-stone-600 peer-focus:mb-5"
                    >
                        Phone
                    </span>
                </label>

            </div>
        </form>
    )
}

export default Form