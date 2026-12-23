import React from 'react';
import { X } from 'lucide-react';
import './CodeIcon.css';
export function Overlay({overlayOpen,setOverlayOpen,children}){
 if(!overlayOpen)return null;
 return <div className="overlay-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)setOverlayOpen(false)}}><section className="overlay" role="dialog" aria-modal="true"><button className="closeBtn" aria-label="Close panel" onClick={()=>setOverlayOpen(false)}><X size={22}/></button><div className="content">{children}</div></section></div>;
}
