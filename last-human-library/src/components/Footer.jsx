import { Logo } from './Doodles'
export default function Footer() {
  const a = 'hover:underline decoration-pink decoration-2 underline-offset-4'
  return (<footer id="contact" className="bg-sage mt-16 rounded-t-[3rem] scroll-mt-10"><div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-8">
    <div><div className="flex items-center gap-3"><Logo className="w-12 h-10" /><b className="font-head">THE LAST HUMAN LIBRARY</b></div><p className="mt-3 text-sm">To protect, preserve and share human knowledge — because every story matters.</p></div>
    <nav aria-label="Footer"><h3 className="font-head text-lg mb-2">Navigate</h3><ul className="space-y-1">{['Home', 'Collections', 'Our Mission', 'About', 'Contact'].map(x => <li key={x}><a className={a} href="#top">{x}</a></li>)}</ul></nav>
    <div><h3 className="font-head text-lg mb-2">Collections</h3><ul className="space-y-1">{['Literature', 'Science', 'History', 'Art', 'Music', 'Culture'].map(x => <li key={x}><a className={a} href="#collections">{x}</a></li>)}</ul></div>
    <div><h3 className="font-head text-lg mb-2">Contact <span className="font-hand text-base">(placeholders)</span></h3><p>email@example.com</p><p>+00 0000 000000</p>
      <div className="mt-4 bg-cream rounded-2xl p-4 text-sm"><p><b>Created by:</b> ART ATTACK</p><p><b>Team Members:</b> Nishmitha Hu, Gamini K</p><p><b>Team ID:</b> TEAM-26-0049</p></div></div></div>
    <p className="text-center text-sm pb-6">© 2026 The Last Human Library · A hackathon concept project.</p></footer>)
}
