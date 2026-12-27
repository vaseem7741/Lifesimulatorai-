import React, { useState } from 'react';
import './App.css';

const features = [
  {name:'Business',icon:'💼',desc:'अपना बिजनेस शुरू करें',color:'#dbeafe'},
  {name:'Kamai',icon:'💰',desc:'कमाई के नए रास्ते',color:'#fef3c7'},
  {name:'Career',icon:'🎯',desc:'करियर को नई दिशा दें',color:'#fce7f3'},
  {name:'Bhavishya',icon:'🔮',desc:'अपने भविष्य की योजना',color:'#ede9fe'},
  {name:'AI Assistant',icon:'🤖',desc:'AI से सवाल पूछें',color:'#dcfce7'}
];

const tips = {
 Business:['₹5 लाख में बिजनेस आइडिया','ऑनलाइन बिजनेस','छोटा उद्योग कैसे शुरू करें','बिजनेस प्लान'],
 Kamai:['ऑनलाइन कमाई के तरीके','फ्रीलांसिंग','घर से काम','कमाई के नए अवसर'],
 Career:['सरकारी नौकरी की तैयारी','प्राइवेट नौकरी','नई स्किल सीखें','करियर प्लान'],
 Bhavishya:['5 साल का लक्ष्य','पैसे बचाने की योजना','अपना भविष्य बनाएं','नई आदतें'],
 'AI Assistant':['बिजनेस सलाह','कमाई की सलाह','करियर गाइडेंस','मेरा सवाल']
};

export default function App() {
 const [page,setPage]=useState('Home');
 const [question,setQuestion]=useState('');
 const [answer,setAnswer]=useState('');

 return <div className="app">
  <header className="topbar">
   <div className="brand"><span className="logo">🚀</span><div><b>LifeSimulator AI</b><small>Your Future Starts Here</small></div></div>
   <span className="profile">👤</span>
  </header>

  {page==='Home' ? <>
   <section className="hero">
    <span className="tag">✨ SMART LIFE PLANNER</span>
    <h1>अपना भविष्य<br/>खुद बनाएं!</h1>
    <p>Business, कमाई और Career के लिए स्मार्ट प्लानिंग।</p>
    <button className="heroBtn" onClick={()=>setPage('AI Assistant')}>AI Assistant से बात करें →</button>
    <div className="heroEmoji">🌟</div>
   </section>

   <div className="sectionHead"><div><h2>Explore Features</h2><p>आप क्या करना चाहते हैं?</p></div></div>
   <div className="featureGrid">
    {features.map(f=><button className="feature" key={f.name} onClick={()=>{setPage(f.name);setAnswer('');}}>
     <span className="featureIcon" style={{background:f.color}}>{f.icon}</span>
     <b>{f.name}</b><small>{f.desc}</small><span className="arrow">↗</span>
    </button>)}
   </div>
   <section className="quote"><span>💡 आज का विचार</span><h3>बड़े सपने देखिए, छोटे कदमों से शुरुआत कीजिए।</h3></section>
  </> : <>
   <button className="back" onClick={()=>{setPage('Home');setAnswer('');}}>← वापस Home पर</button>
   <section className="pageTitle"><h1>{page}</h1><p>आपकी सफलता की शुरुआत यहीं से होती है।</p></section>
   <div className="options">
    {tips[page].map(t=><button key={t} onClick={()=>{setQuestion(t);setAnswer('यह सुविधा तैयार की जा रही है। जल्द ही आपको इस विषय पर पूरी जानकारी और उपयोगी योजना मिलेगी।')}}>{t}<span>→</span></button>)}
   </div>
   {page==='AI Assistant' && <div className="chat">
    <h3>🤖 अपना सवाल पूछें</h3>
    <textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="यहाँ अपना सवाल लिखें..."/>
    <button onClick={()=>setAnswer(question.trim()?'आपका सवाल मिल गया। वास्तविक AI जवाब के लिए AI सेवा जोड़ना बाकी है।':'पहले अपना सवाल लिखें।')}>सवाल भेजें →</button>
   </div>}
   {answer && <div className="answer"><b>जवाब</b><p>{answer}</p></div>}
  </>}

  <footer>LifeSimulator AI <span>•</span> सपनों से सफलता तक</footer>
 </div>;
}
