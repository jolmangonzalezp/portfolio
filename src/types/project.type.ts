import type { Component } from 'vue'
import type { IconDefinition } from '@fortawesome/free-brands-svg-icons'

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface StackItem {
  name: string
  icon?: Component
  fa?: IconDefinition
  src?: string
  color?: string
}
