'use client'
import React, { useCallback } from 'react'
import Link from 'next/link'
import { useState } from 'react'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // ✅ useCallback prevents infinite re-renders
    const generate = useCallback(async () => {
        // ✅ Reset states first
        setError("")
        setgenerated("")
        setLoading(true)

        // ✅ Client-side validation (runs ONCE per click)
        const trimmedUrl = url.trim()
        const trimmedShortUrl = shorturl.trim()
        
        if (!trimmedUrl || !trimmedShortUrl) {
            setError("Both URL and short URL are required")
            setLoading(false)
            return
        }

        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    url: trimmedUrl, 
                    shorturl: trimmedShortUrl 
                })
            })
            
            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || 'Failed to generate')
            }

            const result = await response.json()
            if (result.success) {
                setgenerated(`${window.location.origin}/${trimmedShortUrl}`)
                seturl("")
                setshorturl("")
            } else {
                throw new Error(result.message)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }, [url, shorturl])  // ✅ Dependencies

    return (
        <div className='bg-purple-700 w-1/2 flex flex-col m-5 p-5 items-center gap-5 rounded-2xl mx-auto'>
            <h1 className='font-bold text-2xl'>Generate your short URLs</h1>
            
            <div className='flex flex-col w-full gap-5 items-center'>
                <input 
                    value={url}
                    onChange={(e) => seturl(e.target.value)}
                    className='w-full border bg-white text-black placeholder:text-slate-500 focus:outline-none focus:ring-2 rounded-md p-2'
                    placeholder='Enter your URL'
                    disabled={loading}
                />
                
                <input 
                    value={shorturl}
                    onChange={(e) => setshorturl(e.target.value)}
                    className='w-full border bg-white text-black placeholder:text-slate-500 focus:outline-none focus:ring-2 rounded-md p-2'
                    placeholder='Enter your preferred short URL text'
                    disabled={loading}
                />
                
                <button 
                    onClick={generate}
                    disabled={loading || !url.trim() || !shorturl.trim()}
                    className='rounded-md w-fit px-5 py-2 font-bold bg-purple-500 text-xl mt-auto shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    {loading ? "Generating..." : "Generate"}
                </button>
            </div>

            {error && (
                <div className='text-red-200 bg-red-800 p-3 rounded-md w-full text-center'>
                    {error}
                </div>
            )}

            {generated && (
                <div className='text-green-200 bg-green-800 p-3 rounded-md w-full'>
                    <p>Your short URL:</p>
                    <Link 
                        href={`/${generated.split('/').pop()}`}
                        target="_blank" 
                        className="font-bold underline block"
                    >
                        {generated}
                    </Link>
                </div>
            )}
        </div>
    )
}

export default Shorten
