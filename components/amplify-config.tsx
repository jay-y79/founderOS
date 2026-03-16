// components/amplify-config.tsx
"use client"

import { Amplify } from 'aws-amplify'
import outputs from '@/amplify_outputs.json'

Amplify.configure(outputs)

export function AmplifyClientConfig() {
  return null // Ce composant ne rend rien, il configure juste Amplify
}