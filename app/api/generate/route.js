import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    try {
        const body = await request.json();
        const { url, shorturl } = body;



        // Connection and creation
        const client = await clientPromise;
        const db = client.db("bitlinks");
        const collection = db.collection("url");


        // Check if the short url exists
        const existing = await collection.findOne({ shorturl });
        if (existing) {
            return Response.json({ 
                success: false, 
                error: true, 
                message: 'Short URL already exists' 
            }, { status: 409 });
        }

        // Insert cleaned data
        await collection.insertOne({
            url,
            shorturl
        });

        return Response.json({ 
            success: true, 
            error: false, 
            message: 'URL generated successfully',
        });

    } catch (error) {
        console.error('API Error:', error);
        return Response.json({ 
            success: false, 
            error: true, 
            message: 'Server error' 
        }, { status: 500 });
    }
}
