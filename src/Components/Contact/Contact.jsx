import React, { useState } from 'react'
import contactImg from '../../assets/contact.png'
import { TfiEmail } from "react-icons/tfi";
import { contactSchema } from './ContactSchema';

function Contact() {

    const [form, setForm] = useState({ name: "", company: "", email: "", number: "", message: "" })
    const [error, setError] = useState({});
    const [code, setCode] = useState("+92")

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError({ ...error, [e.target.name]: "" })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await contactSchema.validate(form, { abortEarly: false });
            setError({});
            alert("your form successfully filled.")
        } catch (err) {
            const newError = {};
            if (err.inner) {
                err.inner.forEach((item) => {
                    newError[item.path] = item.message;
                });
            } else {
                console.log(err)
                newError.general = err.message;
            }
            setError(newError);
        }
    };

    return (
        <section className=' bg-zinc-100 px-8 lg:px-10 max-w-[1400px] mx-auto'>
            <div className='max-w-[1300px] mx-auto py-8 sm:py-10 lg:px-8 xl:px-20 '>
                <div className='grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] max-w-[1140px] mx-auto lg:px-5 lg:py-16 gap-6 lg:gap-8'>
                    {/* left side */}
                    <div className='w-full lg:p-5'>
                        <div className='mt-4 sm:mt-8 lg:p-12 xl:p-20'>
                            <div className='flex w-fit items-center gap-2 mb-5'>
                                <hr className='flex w-10 border-2 text-zinc-700 ' />
                                <h1 className='text-[#534BC3] text-xl sm:text-2xl'>Contact Us</h1>
                            </div>
                            <h2 className='text-xl sm:text-2xl text-zinc-600 font-semibold mt-4 uppercase'>
                                We're excited<br />
                                about the possibility
                            </h2>
                            <span className='mt-4 block font-bold text-3xl sm:text-4xl'>of working</span>
                            <span className='ml-4 sm:ml-7 block font-bold text-3xl sm:text-4xl'>With You</span>
                            <h3 className='max-w-full mt-4 text-lg sm:text-xl'>TO HELP FILL YOUR <br /> SALES PIPELINE</h3>
                            <p className='max-w-full text-gray-500 text-base sm:text-lg leading-6 mt-2'>Please let us know if you have <br /> any questions.</p>
                        </div>
                    </div>
                    {/* right side */}
                    <div className='w-full bg-[#F8F8FB] rounded-[16px] p-4  md:p-8 relative overflow-hidden'>
                        <h2 className='relative z-10 text-base sm:text-lg lg:text-[23px] font-semibold'>We’d love hear from You! <br /> Let’s get in touch</h2>
                        <img src={contactImg} alt="" className='absolute z-0 right-0 top-0 w-20 sm:w-24 md:w-30 pointer-events-none' />
                        <form onSubmit={handleSubmit} className='relative z-10 mt-4 lg:mt-8'>
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6'>
                                <div className='w-full flex flex-col '>
                                    <label>Full Name</label>
                                    <input type="text" value={form.name} onChange={handleChange} name='name' id='name' placeholder='Enter Your Name...' className='rounded-lg lg:px-6 px-2 py-2 focus:outline-none border border-zinc-500 w-full' />
                                    {error.name && <p className='text-red-500 text-[14px]'>{error.name}</p>}
                                </div>
                                <div className='w-full flex flex-col'>
                                    <label>Company</label>
                                    <input type="text" value={form.company} onChange={handleChange} name='company' id='company' placeholder='Company Name' className='rounded-lg lg:px-6 px-2 py-2 focus:outline-none border border-zinc-500 w-full' />
                                    {error.company && <p className='text-red-500 text-[14px]'>{error.company}</p>}
                                </div>
                                <div className='w-full flex flex-col'>
                                    <label>Email</label>
                                    <div className='rounded-lg px-2 py-2 flex items-center gap-2 border border-zinc-500 w-full'>
                                        <span><TfiEmail /></span>
                                        <input name='email' type="text" value={form.email} onChange={handleChange} placeholder='Email' className='w-full focus:outline-none' />
                                    </div>
                                    {error.email && <p className='text-red-500 text-[14px]'>{error.email}</p>}
                                </div>

                                <div className='w-full flex flex-col '>
                                    <label>Phone Number</label>
                                    <div className='pl-1 pr-2 py-2 flex min-w-0 border rounded-lg border-zinc-500'>
                                        <select value={code} onChange={(e) => setCode(e.target.value)} className='outline-none'>
                                            <option value="+92">Pk</option>
                                            <option value="+91">+91</option>
                                            <option value="+93">+93</option>
                                        </select>
                                        <input type="text" value={form.number} onChange={handleChange} name='number'
                                            placeholder='3001234567' className='rounded-lg focus:outline-none w-full' />
                                    </div>
                                    {error.number && <p className='text-red-500 text-[14px]'>{error.number}</p>}
                                </div>
                            </div>
                            <div className='w-full flex flex-col mb-5 mt-4'>
                                <label htmlFor="">Message</label>
                                <textarea value={form.message} onChange={handleChange} name="message" id="" placeholder='Type Your Message Here..' className='w-full border focus:outline-none border-zinc-500 rounded-lg px-3 py-4 sm:py-5 '></textarea>
                                {error.message && <p className='text-red-500 text-[14px]'>{error.message}</p>}

                                <button type='submit' className='w-fit mt-6 sm:mt-10 bg-[#534BC3] hover:bg-[white] border-2 duration-200 hover:border-[#534BC3] hover:text-[#534BC3] text-white rounded-lg text-base sm:text-lg px-5 sm:px-6 py-3 font-semibold'>Send Message</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact