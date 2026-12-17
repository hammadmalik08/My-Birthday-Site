export type MemoryPhoto = {
  src: string
  alt: string
  caption: string
  featured?: boolean
}

export const memories: MemoryPhoto[] = [
  {
    src: import.meta.env.BASE_URL + 'assets/images/memory-1.jpg',
    alt: 'Hammad Malik smiling warmly in a pink shirt',
    caption: 'A smile that lights up the room.',
    featured: true,
  },
  {
    src: import.meta.env.BASE_URL + 'assets/images/memory-2.jpg',
    alt: 'Hammad Malik in a stylish portrait',
    caption: 'Confidence, calm, and character.',
  },
  {
    src: import.meta.env.BASE_URL + 'assets/images/memory-3.jpg',
    alt: 'Hammad Malik outdoor portrait',
    caption: 'Making every moment count.',
  },
  {
    src: import.meta.env.BASE_URL + 'assets/images/memory-4.jpg',
    alt: 'Hammad Malik posing with style',
    caption: 'Here’s to the moments ahead.',
  },
]
