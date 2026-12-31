"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';

function Navbar() {

    const pathname = usePathname();

    const navLinks = [
        {
            href: "/",
            title: "Home"
        },
        {
            href: "/store",
            title: "Store"
        }
    ]
  return (
    <>
    
    <nav className='gap-4 justify-between flex items-center'>
        <div>
      {
        navLinks.map((item)=>(
            <Link className={`mr-4 p-4 ${pathname === item.href ? "text-sky-500" : ""}`} key={item.href} href={item.href}>{item.title}</Link>
        ))}
        </div>

        <Link href="/cart" className={`p-4 ${pathname === "/cart" ? "text-sky-600" : ""}`}>
            cart
        </Link>


    </nav>
    <hr className='h-px bg-gray-500 border-0'/>
    </>

    )}

export default Navbar
