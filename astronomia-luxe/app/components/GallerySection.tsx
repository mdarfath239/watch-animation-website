import FlowingMenu from './FlowingMenu'

const demoItems = [
  { link: '#', text: 'Crystal', image: '/frames/ezgif-frame-010.jpg' },
  { link: '#', text: 'Calibre', image: '/frames/ezgif-frame-080.jpg' },
  { link: '#', text: 'Tourbillon', image: '/frames/ezgif-frame-140.jpg' },
  { link: '#', text: 'Components', image: '/frames/ezgif-frame-220.jpg' }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-12 sm:py-24">
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-10 mb-12">
        <span className="label-upper block mb-6" style={{ color: 'var(--rose-gold)' }}>Gallery</span>
        <span className="rg-rule mb-8 block" />
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl" style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}>
          Perspectives of precision.
        </h2>
      </div>
      <div style={{ height: '500px', position: 'relative', width: '100%' }}>
        <FlowingMenu 
          items={demoItems} 
          bgColor="var(--color-bg)"
          textColor="var(--color-text-primary)"
          marqueeBgColor="var(--color-rose-gold)"
          marqueeTextColor="var(--color-bg)"
          borderColor="rgba(237, 232, 224, 0.1)"
          speed={15}
        />
      </div>
    </section>
  )
}
