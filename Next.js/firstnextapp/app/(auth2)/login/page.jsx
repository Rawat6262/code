import Link from "next/link"

export async function metadata({params}){
  let id = (await params).auth2
}
function page() {
  return (
    <div>page
      <Link href='/blog'>blog_page</Link>
    </div>
  )
}

export default page