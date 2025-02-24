import "./globals.css"
import type { Metadata } from "next"
import { Sofia_Sans } from "next/font/google"

import NoMobile from "@/components/pages/no-mobile"

export const metadata: Metadata = {
	title: "HackSpy",
	description: "Commit integrity checker for hackathons",
}

const sofiaSans = Sofia_Sans({
	preload: true,
	subsets: ["latin"],
})

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en" className={"dark"}>
			<body
				className={`${sofiaSans.className} min-h-screen w-screen bg-black text-white antialiased`}
			>
				<div className={"min-h-screen w-screen lg:hidden"}>
					<NoMobile />
				</div>
				<div className={"hidden min-h-screen w-screen lg:block"}>
					{children}
				</div>
			</body>
		</html>
	)
}

export const revalidate = 0
