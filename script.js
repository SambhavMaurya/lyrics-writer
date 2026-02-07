const rhymeBank = {
  A: ["fire","desire","wire","higher"],
  B: ["night","light","sight","flight"],
  C: ["fall","wall","call","all"]
};

const structures = {
  Rap: ["Chorus","Rap","Pre","Chorus","Final Explosion"],
  Deep: ["Intro","Verse","Build","Chorus","Bridge","Final Chorus"],
  Pop: ["Verse","Pre","Chorus","Verse","Chorus","Final Chorus"],
  Rock: ["Verse","Pre","Chorus","Verse","Bridge","Final Chorus"],
  Cinematic: ["Intro","Verse","Build","Pre","Chorus","Final Chorus"]
};

function generate(){
  const style = styleEl().value;
  const rhythm = rhythmEl().value.trim();
  const seed = seedEl().value.trim();
  const rhymePattern = rhymeEl().value;

  if(!seed || !rhythm){
    out().innerText = "⚠ Rhythm + Seed required";
    return;
  }

  const rhythmBlocks = rhythm.split("-").map(x=>parseInt(x));
  const words = seed.split(/\s+/);
  const flow = structures[style];

  let text = "";

  flow.forEach((section,i)=>{
    text += `[${section}]\n`;
    text += generateSection(words, rhythmBlocks, rhymePattern);
    text += "\n\n";
  });

  out().innerText = text;
}

// ===== CORE GENERATOR =====

function generateSection(words, rhythm, rhymePattern){
  let lines = [];
  let rhymeKeys = rhymePattern.split("");

  for(let i=0;i<4;i++){
    let beats = rhythm[i % rhythm.length];
    let rhymeKey = rhymeKeys[i % rhymeKeys.length];

    let line = buildLine(words, beats, rhymeKey);
    lines.push(line);
  }

  return lines.join("\n");
}

// ===== LINE BUILDER =====

function buildLine(words, beats, rhymeKey){
  let line = "";

  for(let i=0;i<beats-1;i++){
    line += words[rand(0,words.length-1)] + " ";
  }

  let rhyme = rhymeBank[rhymeKey][rand(0,rhymeBank[rhymeKey].length-1)];
  return (line + rhyme).trim();
}

// ===== UTILS =====

function rand(min,max){
  return Math.floor(Math.random()*(max-min+1))+min;
}

const styleEl = () => document.getElementById("style");
const rhythmEl = () => document.getElementById("rhythm");
const seedEl = () => document.getElementById("seed");
const rhymeEl = () => document.getElementById("rhyme");
const out = () => document.getElementById("output");
