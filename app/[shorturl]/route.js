// ✅ Next.js 16+: await params
import clientPromise from '@/lib/mongodb'
import { NextResponse } from 'next/server'

export async function GET(request, context) {
    try {
        // ✅ Next.js 16+: params is a Promise
        const params = await context.params
        const { shorturl } = params

        if (!shorturl?.trim()) {
            return NextResponse.redirect(new URL('/shorten', request.url))
        }

        const client = await clientPromise
        const db = client.db("bitlinks")
        const collection = db.collection("url")

        const urlData = await collection.findOne({ 
            shorturl: shorturl.trim() 
        })

        if (!urlData?.url) {
            return NextResponse.redirect(new URL('/shorten', request.url))
        }

        // Track visit
        await collection.updateOne(
            { shorturl: shorturl.trim() },
            { $inc: { visits: 1 }, $set: { lastVisited: new Date() } }
        )

        return NextResponse.redirect(urlData.url)
    } catch (error) {
        console.error('Redirect error:', error)
        return NextResponse.redirect(new URL('/shorten', request.url))
    }
}
