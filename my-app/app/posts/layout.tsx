
 export const metadata = {
    title: "articles page",
}
export default function RootLayout({children}){
    return(
        <div>
            <h1  className="bg: bg-green-300 w-fit" >This is the posts layout.</h1>
            {children}
        </div>
    )
}