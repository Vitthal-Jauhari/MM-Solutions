export async function isAllowed(ip: string): Promise<boolean> {
    try {
        const key = process.env.SUPABASE_SECRET_KEY!
        const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" }
        if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`

        const res = await fetch(new URL("/rest/v1/rpc/check_rate_limit", process.env.SUPABASE_URL), {
            method: "POST",
            headers,
            body: JSON.stringify({ p_ip: ip }),
            signal: AbortSignal.timeout(5000),
        })
        if (!res.ok) throw new Error(`rate limit returned ${res.status}`)
        return await res.json()
    } catch (error) {
        console.error("Rate limit check failed: ", error)
        return true
    }
}
