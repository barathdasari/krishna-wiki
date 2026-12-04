const sections = [
  ["01","The Life","From the prison in Mathura to the final silence at Prabhasa — a life told across its many textual traditions."],
  ["02","The Stories","A deep archive of pivotal episodes, intimate moments, lesser-known encounters and turning points."],
  ["03","The People","Radha, Rukmini, Balarama, Arjuna, Draupadi, Karna, Uddhava and the human world around Krishna."],
  ["04","The Teachings","Explore the Bhagavad Gita, Uddhava Gita and Anugita with context, themes and cross-references."],
  ["05","The Sources","Read across the Mahabharata, Bhagavata Purana, Harivamsha, Vishnu Purana and later devotional works."],
  ["06","The Legacy","How poets, philosophers, artists and living traditions have understood Krishna across centuries."]
];
const eras = [
  ["Mathura","Birth, prophecy, Kamsa and the departure from the city"],
  ["Gokula","The child among cowherds, danger, play and wonder"],
  ["Vrindavan","The forest, the flute, Radha and the gopis"],
  ["Mathura","The return, Kamsa’s fall and the end of tyranny"],
  ["Dwaraka","The Yadava city, family, diplomacy and kingship"],
  ["Kurukshetra","The charioteer, the war and the teaching"]
];
export default function Home(){return <main className="shell">
<header className="topbar"><a className="brand" href="#">KRISHNA<small>A CHARACTER & SCRIPTURE ARCHIVE</small></a><nav className="nav"><a href="/krishna-wiki/biography/">The Life</a><a href="/krishna-wiki/stories/">Stories</a><a href="#explore">Explore</a><a href="#method">Our Method</a></nav></header>
<section className="hero"><div><div className="eyebrow">An epic life · A universe of stories</div><h1>Beyond the<br/><em>Blue.</em></h1><p className="intro">A journey through the life, relationships, conflicts and philosophy of Krishna — from the first cry in Mathura to the final departure at Prabhasa. Told with narrative depth, textual context and room for the questions that endure.</p><div className="actions"><a className="btn primary" href="/krishna-wiki/biography/">Begin the journey</a><a className="btn" href="/krishna-wiki/stories/">Explore the stories</a></div></div><div className="art"><div className="mandala"><span className="sanskrit">कृष्ण</span></div><span className="art-note">One life · Many tellings</span></div></section>
<section className="section" id="journey"><div className="head"><div><div className="eyebrow">A life in six movements</div><h2>The long arc of a life</h2></div><p className="section-intro">A navigable chronology, not a claim that every source tells the story in the same order. Dates and sequence will be labelled where traditions differ.</p></div><div className="timeline">{eras.map(([place,desc],i)=><div className="moment" key={place+i}><strong>0{i+1} / {place}</strong><span>{desc}</span></div>)}</div></section>
<section className="section dark" id="explore"><div className="head"><div><div className="eyebrow">Enter the archive</div><h2>Many doors. One universe.</h2></div><p className="section-intro">Move between biography, narrative, character dossiers, philosophy and the sources themselves. Every story will point back to where it is told.</p></div><div className="cards">{sections.map(([n,title,desc])=><a className="card" key={n} href={title==="The Life"?"/biography":title==="The Stories"?"/stories":"#method"}><div className="num">{n}</div><h3>{title}</h3><p>{desc}</p></a>)}</div></section>
<section className="promise" id="method"><blockquote>“The archive will distinguish what a text says, what a commentator sees, and what a living tradition remembers.”</blockquote><p>A source-first promise</p></section>
<section className="section"><div className="eyebrow">A note on the telling</div><h2>Wonder, without flattening the sources.</h2><p className="section-intro">Krishna’s story is not preserved in one single, uniform account. The Mahabharata, Bhagavata Purana, Harivamsha, Vishnu Purana, regional retellings and devotional poetry sometimes overlap and sometimes diverge. This archive will make those differences visible rather than quietly merging them into one version.</p><p className="section-intro" style={{marginTop:22,fontSize:11}}>Research status: foundational source map in progress. Individual story pages will identify primary text, canto/parva and chapter or verse references, translation choices, parallel versions and later interpretations.</p></section>
<footer className="footer"><span>KRISHNA — THE COMPLETE CHARACTER & SCRIPTURE ARCHIVE</span><span>Built with reverence. Edited with care.</span></footer>
</main>}