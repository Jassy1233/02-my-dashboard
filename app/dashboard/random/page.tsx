import { cacheLife } from "next/cache"
import { Suspense } from "react"

export default async function UniqueContent() {
    'use cache'

    cacheLife({
        stale: 5, //Tiempo en el que se considará obsoleto
        revalidate: 10, //Tiempo en que se revalide
        //expire: 86400 //Tiempo hasta que expire
    })

    const random = Math.random()
    const now = Date.now()
    const date = new Date()
    const uuid = crypto.randomUUID()
    const bytes = crypto.getRandomValues(new Uint8Array(16))

    return (
        <div>
            <p>{random}</p>
            <p>{now}</p>
            <p>{date.getTime()}</p>
            <p>{uuid}</p>
            <p>{bytes}</p>
        </div>
    )
}

