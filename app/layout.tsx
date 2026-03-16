//"use client"; // Assure-toi que c'est bien présent en haut

import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import { AmplifyClientConfig } from '@/components/amplify-config' // On va créer ce petit fichier
import { Amplify } from 'aws-amplify';
import outputs from '@/amplify_outputs.json'; // Le @ pointe vers la racine

// On configure Amplify une seule fois ici
Amplify.configure(outputs);

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'FounderOS - AI-Powered Startup Validation',
  description: 'Stress-test your startup ideas with AI agents. Get VC-grade analysis, market insights, and execution plans in seconds.',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({ 
  children,
 }: { children: React.ReactNode;

  }) {
  return (
    <html lang="en">
      <body className={_jetbrains.variable}>
        <AmplifyClientConfig />
        {children}
      </body>
    </html>
  );
}

// // app/layout.tsx
// import type { Metadata } from 'next'
// import { JetBrains_Mono } from 'next/font/google'
// import './globals.css'
// import { AmplifyClientConfig } from '@/components/amplify-config' // On va créer ce petit fichier

// const _jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

// export const metadata: Metadata = {
//   title: 'FounderOS - AI-Powered Startup Validation',
//   description: 'Stress-test your startup ideas with AI agents.',
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body className={_jetbrains.variable}>
//         <AmplifyClientConfig />
//         {children}
//       </body>
//     </html>
//   )
// }

// app/layout.tsx
//"use client"; // Assure-toi que c'est bien présent en haut

// import { Amplify } from 'aws-amplify';
// import outputs from '@/amplify_outputs.json';
// import './globals.css';

// On configure Amplify ici au niveau le plus haut
// Amplify.configure(outputs);

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }

// OLD SCRIPT REPLACED BY THE ABOVE FUNCTION
// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en">
//       <body className="font-sans antialiased">{children}</body>
//     </html>
//   )
// }