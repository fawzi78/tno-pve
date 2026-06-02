const canvas = document.getElementById('pveMap');
const ctx = canvas.getContext('2d');
const btnContainer = document.getElementById('sectorButtons');
const intelContent = document.getElementById('intelContent');

// 1. Generate Buttons
Object.keys(pveData).forEach(sector => {
    const btn = document.createElement('button');
    btn.innerText = sector;
    btn.onclick = () => showSector(sector);
    btnContainer.appendChild(btn);
});

// Helper: Determine color based on boss level
function getDifficultyColor(level) {
    if (level <= 40) return "#00ff66"; // Green (Easy)
    if (level <= 80) return "#ffcc00"; // Yellow (Medium)
    if (level <= 110) return "#ff6600"; // Orange (Hard)
    return "#ff0000"; // Red (Extreme)
}

// 2. Draw Sector Nodes
function drawMap() {
    // Clear the canvas first
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Loop through every coordinate defined in your data.js
    for (const [name, pos] of Object.entries(sectorCoordinates)) {
        // Find the boss level for this sector to get the right color
        const sectorInfo = pveData[name];
        const level = sectorInfo ? sectorInfo.boss.level : 0;
        const color = getDifficultyColor(level);

        // --- OUTER GLOW ---
        ctx.save(); // Save state to apply transparency
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.3; // Make the glow soft
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2); 
        ctx.fill();
        ctx.restore(); // Restore state to remove transparency for the inner dot
        
        // --- INNER DOT (The core) ---
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 4, 0, Math.PI * 2); 
        ctx.fill();
    }
}

// 3. Display Intel
function showSector(sectorName) {
    const data = pveData[sectorName];
    if (!data) return;

    const diffColor = getDifficultyColor(data.boss.level);

    intelContent.innerHTML = `
        <div class="intel-card" style="border: 1px solid ${diffColor}; padding: 15px; background: rgba(0,0,0,0.8); border-radius: 12px;">
            <h2 style="color: ${diffColor}; text-align: center; margin-top: 0; text-transform: uppercase; letter-spacing: 2px;">${sectorName}</h2>
            
            <div class="boss-display" style="text-align: center; margin: 20px 0; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 10px; cursor: pointer; border: 1px dashed ${diffColor}" 
                 onclick="openNPC('${data.boss.name}', '${data.boss.icon}', '${data.boss.level}')">
                <p style="color: ${diffColor}; font-weight: bold; font-size: 0.7em; margin: 0 0 10px 0;">[ PRIMARY TARGET IDENTIFIED ]</p>
                <img src="${data.boss.icon}" style="width: 140px; height: 140px; border: 2px solid ${diffColor}; border-radius: 50%; box-shadow: 0 0 25px ${diffColor}; background: #000;">
                <h3 style="margin: 15px 0 5px 0; font-size: 1.5em;">${data.boss.name}</h3>
                <span style="background: ${diffColor}; color: black; padding: 3px 12px; border-radius: 20px; font-weight: bold; font-size: 0.8em;">THREAT LEVEL: ${data.boss.level}</span>
            </div>

            <p style="font-size: 0.75em; color: #888; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px;">Escort Fleet Composition:</p>
            <div class="unit-list" style="display: grid; gap: 8px;">
                ${data.units.map(u => `
                    <div onclick="openNPC('${u.name}', '${u.icon}', '${u.level}')" 
                         style="display: flex; align-items: center; gap: 12px; background: #161b22; padding: 8px; border-radius: 8px; border-left: 3px solid #444; cursor: pointer; transition: 0.2s;" 
                         onmouseover="this.style.borderLeftColor='${diffColor}'; this.style.background='#1a1f29'" 
                         onmouseout="this.style.borderLeftColor='#444'; this.style.background='#161b22'">
                        <img src="${u.icon}" style="width: 40px; height: 40px; border-radius: 4px; background: black;">
                        <div>
                            <div style="font-weight: bold; font-size: 0.85em;">${u.name}</div>
                            <div style="color: #666; font-size: 0.7em;">Sub-Level: ${u.level}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    drawMap();
    
    // --- SELECTION RING ---
    const pos = sectorCoordinates[sectorName];
    if (pos) {
        ctx.save();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 9, 0, Math.PI * 2); 
        ctx.stroke();
        ctx.restore();
    }
}

// Handle clicks on the map
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (const [name, pos] of Object.entries(sectorCoordinates)) {
        // Detection range slightly larger than the dot for easier clicking
        if (Math.hypot(x - pos.x, y - pos.y) < 15) { 
            showSector(name); 
            break; 
        }
    }
});

// Initial draw
drawMap();

// Modal functions
function openNPC(name, icon, level) {
    document.getElementById('modalImg').src = icon;
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalLevel').innerText = "Target Level: " + level;
    document.getElementById('npcModal').style.display = "block";
}

function closeModal() {
    document.getElementById('npcModal').style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById('npcModal');
    if (event.target == modal) {
        closeModal();
    }
}