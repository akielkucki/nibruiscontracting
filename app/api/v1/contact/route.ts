import {NextResponse} from "next/server";

export async function POST(r: Request) {
    await r.json().then(data => console.log("Form response: ", data))
    return NextResponse.json({ message: 'Contact form submitted successfully' }, {status: 200})
}