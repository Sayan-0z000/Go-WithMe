"use client"
import React, { useState } from 'react'
// ✅ Corrected Header path: Layout will provide the main header, 
// so we don't need to import it here to avoid duplication

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react'
// ✅ Using a simple alert or local state since you want to avoid 'sonner'

function ContactUs() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus("IDLE");

        // 🎯 1. Capture Form Data
        const formData = new FormData(e.target as HTMLFormElement);
        
        try {
            // 🎯 2. Real Submission Logic (Using Formspree as an example)
            // Replace 'YOUR_FORM_ID' with your actual Formspree ID
            const response = await fetch("https://formspree.io/f/xwvpwjaw", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus("SUCCESS");
                (e.target as HTMLFormElement).reset();
            } else {
                setStatus("ERROR");
            }
        } catch (error) {
            setStatus("ERROR");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='min-h-screen bg-white'>
            {/* ❌ Removed <Header /> tag here to fix the double header issue */}
            
            <div className='max-w-6xl mx-auto px-5 py-12 md:py-20'>
                <div className='text-center mb-12'>
                    <h1 className='text-4xl font-bold text-slate-900'>Contact Us</h1>
                    <p className='text-gray-500 mt-3'>Have questions? We're here to help you plan your next trip.</p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                    {/* Information Section */}
                    <div className='space-y-8'>
                        <div className='flex items-start gap-5'>
                            <div className='p-3 bg-blue-50 rounded-lg text-blue-600'>
                                <Mail className='w-6 h-6' />
                            </div>
                            <div>
                                <h3 className='font-semibold text-lg text-slate-800'>Email Us</h3>
                                <p className='text-gray-500'>help.gowithme@gmail.com</p>
                            </div>
                        </div>

                        <div className='flex items-start gap-5'>
                            <div className='p-3 bg-green-50 rounded-lg text-green-600'>
                                <Phone className='w-6 h-6' />
                            </div>
                            <div>
                                <h3 className='font-semibold text-lg text-slate-800'>Call Us</h3>
                                <p className='text-gray-500'>+917477374505</p>
                            </div>
                        </div>

                    </div>

                    {/* Active Form Section */}
                    <form onSubmit={onSubmit} className='bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-4 shadow-sm'>
                        {status === "SUCCESS" && (
                            <div className="p-3 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                                ✅ Message received! We will get back to you soon.
                            </div>
                        )}
                        {status === "ERROR" && (
                            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
                                ❌ Something went wrong. Please try again.
                            </div>
                        )}

                        <div>
                            <label className='text-sm font-medium mb-1 block text-slate-700'>Your Name</label>
                            <Input name="name" placeholder='John Doe' required />
                        </div>
                        <div>
                            <label className='text-sm font-medium mb-1 block text-slate-700'>Email Address</label>
                            <Input name="email" type='email' placeholder='john@example.com' required />
                        </div>
                        <div>
                            <label className='text-sm font-medium mb-1 block text-slate-700'>Message</label>
                            <Textarea name="message" placeholder='How can we help you?' className='h-32' required />
                        </div>
                        
                        <Button type="submit" className='w-full' disabled={loading}>
                            {loading ? (
                                <span className='flex items-center gap-2'>
                                    <Loader2 className='w-4 h-4 animate-spin' /> Sending...
                                </span>
                            ) : (
                                <span className='flex items-center gap-2'>
                                    <Send className='w-4 h-4' /> Send Message
                                </span>
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ContactUs