# lyrics-writer
<script>
function generate(){
  const style = document.getElementById("style").value;
  const rhythm = document.getElementById("rhythm").value.trim();
  const seed = document.getElementById("seed").value.trim();

  if(!rhythm || !seed){
    output.innerText = "⚠ Rhythm + Seed lines are required.";
    return;
  }

  const structures = {
    Rap: ["Chorus","Rap","Pre","Chorus","Final Explosion"],
    Deep: ["Intro","Verse","Build","Chorus","Bridge","Final Chorus"],
    Pop: ["Verse","Pre","Chorus","Verse","Chorus","Final Chorus"],
    Rock: ["Verse","Pre","Chorus","Verse","Bridge","Final Chorus"],
    Cinematic: ["Intro","Verse","Build","Pre","Chorus","Final Chorus"]
  };

  const flow = structures[style] || ["Verse","Pre","Chorus","Final Chorus"];

  let outputText = "";

  flow.forEach(section => {
    outputText += `[${section}]\n`;
    outputText += generateSection(section, rhythm, seed, style) + "\n\n";
  });

  document.getElementById("output").innerText = outputText;
}

function generateSection(section, rhythm, seed, style){
  const words = seed.split(/\s+/);
  let lines = [];

  for(let i=0;i<4;i++){
    let line = "";
    for(let j=0;j<6;j++){
      line += words[Math.floor(Math.random()*words.length)] + " ";
    }
    lines.push(line.trim());
  }

  return lines.join("\n");
}
</script>
