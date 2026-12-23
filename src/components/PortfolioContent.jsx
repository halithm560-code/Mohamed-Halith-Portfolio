import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Download, ExternalLink, Send } from 'lucide-react';
import profilePhoto from '../assets/profile.png';

const profile = {
  name: 'Mohamed Halith S',
  title: 'B.E. Mechanical Engineering | III Year',
  email: 'halithm560@gmail.com',
  phone: '+91 9092848112',
  linkedin: 'https://linkedin.com/in/mohamed-halith-s08',
  github: '',
};

export function AboutContent() {
  return <><h1 className="title">About Me</h1><div className="split about-layout"><div className="left"><p className="lead">Hello, I’m {profile.name}.</p><p>{profile.title} at Ramco Institute of Technology. I’m interested in CAD modelling, manufacturing, robotics, embedded systems and industrial operations.</p><p>I’m seeking opportunities to apply engineering knowledge and contribute to design, manufacturing, production and quality-related activities.</p><div className="inline-actions"><a className="action-link" href="/resume.pdf" download="Mohamed_Halith_S_Resume.pdf"><Download size={17}/> Download Resume</a></div></div><div className="right"><img src={profilePhoto} alt="Mohamed Halith S" className="profile-pic" /></div></div></>;
}

export function SkillsContent() {
  const groups = [
    ['CAD Software', 'NX CAD', 'AutoCAD', 'Fusion 360'],
    ['Programming', 'Arduino UNO (basic project implementation)'],
    ['Manufacturing', '3D Printing Technology', 'Manufacturing Fundamentals'],
    ['Other Technical Skills', 'Sensors and Actuators', 'Embedded Systems Basics', 'Robotics Concepts', 'Microsoft Excel'],
  ];
  return <><h1 className="title">Technical Skills</h1><div className="tile-grid">{groups.map(([name,...items])=><article className="tile" key={name}><h3>{name}</h3><div className="skill-tags">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></>;
}

export function ProjectsContent() {
  const projects = [
    ['AI-Assisted Tomato Sorting Machine', 'Designed an AI-assisted grading and sorting concept focused on improving sorting efficiency and reducing manual effort. Focused on automation, sensor integration and sorting accuracy.'],
    ['Arduino-Based Automatic Braking System', 'Developed a prototype vehicle that automatically stops when an obstacle is detected using Arduino UNO and IR obstacle sensors. Integrated an L298N motor driver with DC motors and tested at different obstacle distances and angles.'],
  ];
  return <><h1 className="title">Academic Projects</h1><div className="tile-grid">{projects.map(([name,desc])=><article className="tile project-tile" key={name}><h3>{name}</h3><p className="description">{desc}</p></article>)}</div></>;
}

export function ExperienceContent() {
 return <><h1 className="title">Experience & Education</h1><div className="content-list"><section><h3>Internship — Rambal Private Limited, Thiruporur Division</h3><p className="meta">01 June 2026 – 30 June 2026</p><p>One-month internship with exposure to production, quality activities, shop-floor operations and manufacturing practices. Developed practical understanding of industrial workflow, precision, teamwork and continuous improvement.</p></section><section><h3>B.E. Mechanical Engineering</h3><p>Ramco Institute of Technology · 2024–2028 · 6.66/10 (up to 4th Semester)</p></section><section><h3>Higher Secondary Certificate (HSC)</h3><p>SSP Government Higher Secondary School · 2024 · 64.84%</p></section><section><h3>SSLC</h3><p>Corporation Higher Secondary School · 2022 · 60.8%</p></section></div></>;
}

export function AchievementsContent() {
 const items=['NX CAD Certification','AutoCAD Certification','Sensors and Actuators in Mechanical Engineering — SR 3D Solutions, Sivakasi','Materials and Metallurgy for Non-Metallurgists — CMTI, Bengaluru (15–17 July 2026)','3rd Prize — Science Day / Project Exhibition at Ramco Institute of Technology','PALS innoWAH! 2025–26: preliminary round, Cluster Finals at Nandha Engineering College and Grand Finale at IIT Madras','Top 5 performers — AMD AI Workshop, Chennai','Participant — Autodesk Buildathon 2026 online competition','Student Member — SAEINDIA (2026–2027) and ISTE (2026–2029)'];
 return <><h1 className="title">Certifications & Achievements</h1><ul className="achievement-list">{items.map(x=><li key={x}>{x}</li>)}</ul></>;
}

export function ContactContent() {
 const [form,setForm]=useState({name:'',email:'',subject:'',message:''});
 const [error,setError]=useState('');
 const update=(e)=>setForm({...form,[e.target.name]:e.target.value});
 const submit=(e)=>{e.preventDefault();setError('');if(!form.name.trim()||!form.email.trim()||!form.subject.trim()||!form.message.trim()){setError('Please complete every field.');return;}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){setError('Please enter a valid email address.');return;}const body=`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;setError('Your email application should open with the message prepared. The form does not send messages directly.');};
 return <><h1 className="title">Contact</h1><div className="contact-layout"><div className="contact-details"><a href={`mailto:${profile.email}?subject=Portfolio%20Contact`}><Mail/> {profile.email}</a><a href={`tel:${profile.phone.replace(/\s/g,'')}`}><Phone/> {profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={14}/></a></div><form className="contact-form" onSubmit={submit} noValidate><input name="name" placeholder="Your name" value={form.name} onChange={update}/><input name="email" type="email" placeholder="Your email" value={form.email} onChange={update}/><input name="subject" placeholder="Subject" value={form.subject} onChange={update}/><textarea name="message" placeholder="Your message" rows="5" value={form.message} onChange={update}/><button className="action-link" type="submit"><Send size={16}/> Send Message</button>{error&&<p className="form-feedback" role="status">{error}</p>}</form></div></>;
}

export function SocialContent() {
 return <><h1 className="title">Connect</h1><div className="tile-grid"><a className="tile short social-tile" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><h3>LinkedIn</h3><span>View professional profile</span></a><a className="tile short social-tile" href={`mailto:${profile.email}?subject=Portfolio%20Contact`}><Mail/><h3>Email</h3><span>{profile.email}</span></a><a className="tile short social-tile" href={`tel:${profile.phone.replace(/\s/g,'')}`}><Phone/><h3>Phone</h3><span>{profile.phone}</span></a></div><p className="muted-note">A GitHub profile URL was not included in the supplied resume, so no GitHub link has been added.</p></>;
}
