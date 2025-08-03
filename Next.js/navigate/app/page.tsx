'use client'
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Home() {
  let pathname= usePathname()
  console.log(pathname)
  return (
   <div>
    <h1>home page</h1>
    <Link href={'/blog'}>blog</Link>
   </div>
  );
}
