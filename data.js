// data.js
const sectorCoordinates = {
    "Sector 1":    { x: 284, y: 430 },
    "Sector 2":    { x: 327, y: 384 },
    "Sector 3":    { x: 277, y: 293 },
    "Sector 4":    { x: 204, y: 282 },
    "Sector 5":    { x: 165, y: 219 },
    "Sector 6":    { x: 271, y: 213 },
    "Sector 7":    { x: 259, y: 140 },
    "Sector 8":    { x: 127, y: 148 },
    "Sector 9":    { x: 380, y: 293 },
    "Sector 10":   { x: 406, y: 213 },
    "Sector 11":   { x: 419, y: 116 },
    "Sector 12":   { x: 526, y: 150 },
    "Sector 13":   { x: 612, y: 129 },
    "Battle Zone": { x: 586, y: 374 },
};
const pveData = {
    "Sector 1": {
        boss: { name: "Kaleshar", level: 10, icon: "npcs/Render_BOSSKaleshar.png" },
        units: [
            { name: "Zenithar", level: 2, icon: "npcs/Render_Zenithar.png" },
            { name: "Lumisca", level: 4, icon: "npcs/Render_Lumisca.png" },
            { name: "Meridian", level: 5, icon: "npcs/Render_Meridian.png" },
            { name: "Chroma", level: 6, icon: "npcs/Render_Chroma.png" },
            { name: "Zephyrion", level: 7, icon: "npcs/Render_Zephyrion.png" }
        ]
    },
    "Sector 2": {
        boss: { name: "Ashera", level: 20, icon: "npcs/Render_BOSSAshera.png" },
        units: [
            { name: "Zephyrion", level: 7, icon: "npcs/Render_Zephyrion.png" },
            { name: "Novaar", level: 8, icon: "npcs/Render_Novaar.png" },
            { name: "Aquillon", level: 9, icon: "npcs/Render_Aquillon.png" },
            { name: "Aetheros", level: 10, icon: "npcs/Render_Aetheros.png" },
            { name: "Tidaleon", level: 11, icon: "npcs/Render_Tidaleon.png" }
        ]
    },
    "Sector 3": {
        boss: { name: "Graum", level: 30, icon: "npcs/Render_BOSSGraum.png" },
        units: [
            { name: "Tidaleon", level: 11, icon: "npcs/Render_Tidaleon.png" },
            { name: "Titanis", level: 14, icon: "npcs/Render_Titanis.png" },
            { name: "Nautrox", level: 16, icon: "npcs/Render_Nautrox.png" },
            { name: "Abyssalix", level: 17, icon: "npcs/Render_Abyssalix.png" },
            { name: "Echolos", level: 19, icon: "npcs/Render_Echolos.png" }
        ]
    },
    "Sector 4": {
        boss: { name: "Naria", level: 40, icon: "npcs/Render_BOSSNaria.png" },
        units: [
            { name: "Echolos", level: 19, icon: "npcs/Render_Echolos.png" },
            { name: "Meruvius", level: 20, icon: "npcs/Render_Meruvius.png" },
            { name: "Celestius", level: 21, icon: "npcs/Render_Celestius.png" },
            { name: "Vortrex", level: 22, icon: "npcs/Render_Vortrex.png" },
            { name: "Ignitron", level: 25, icon: "npcs/Render_Ignitron.png" }
        ]
    },
    "Sector 5": {
        boss: { name: "Trakson", level: 50, icon: "npcs/Render_BOSSTrakson.png" },
        units: [
            { name: "Solandor", level: 26, icon: "npcs/Render_Solandor.png" },
            { name: "Stormrax", level: 27, icon: "npcs/Render_Stormrax.png" },
            { name: "Polaris", level: 30, icon: "npcs/Render_Polaris.png" }
        ]
    },
    "Sector 6": {
        boss: { name: "Hartun", level: 60, icon: "npcs/Render_BOSSHartun.png" },
        units: [
            { name: "Nautrox", level: 16, icon: "npcs/Render_Nautrox.png" },
            { name: "Polaris", level: 30, icon: "npcs/Render_Polaris.png" },
            { name: "Hydroxus", level: 33, icon: "npcs/Render_Hydroxus.png" },
            { name: "Galestra", level: 35, icon: "npcs/Render_Galestra.png" },
            { name: "Mycelon", level: 36, icon: "npcs/Render_Mycelon.png" }
        ]
    },
    "Sector 7": {
        boss: { name: "Jakhart", level: 70, icon: "npcs/Render_BOSSJakhart.png" },
        units: [
            { name: "Mycelon", level: 36, icon: "npcs/Render_Mycelon.png" },
            { name: "Prismicus", level: 38, icon: "npcs/Render_Prismicus.png" },
            { name: "Solarix", level: 39, icon: "npcs/Render_Solarix.png" },
            { name: "Magnus", level: 40, icon: "npcs/Render_Magnus.png" },
            { name: "Fluxar", level: 42, icon: "npcs/Render_Fluxar.png" }
        ]
    },
    "Sector 8": {
        boss: { name: "Lentra", level: 80, icon: "npcs/Render_BOSSLentra.png" },
        units: [
            { name: "Fluxar", level: 42, icon: "npcs/Render_Fluxar.png" },
            { name: "Umbrae", level: 44, icon: "npcs/Render_Umbrae.png" },
            { name: "Fungorum", level: 45, icon: "npcs/Render_Fungorum.png" },
            { name: "Aquatide", level: 46, icon: "npcs/Render_Aquatide.png" },
            { name: "Maritron", level: 48, icon: "npcs/Render_Maritron.png" }
        ]
    },
    "Sector 9": {
        boss: { name: "Ramvar", level: 90, icon: "npcs/Render_BOSSRamvar.png" },
        units: [
            { name: "Maritron", level: 48, icon: "npcs/Render_Maritron.png" },
            { name: "Luminox", level: 50, icon: "npcs/Render_Luminox.png" },
            { name: "Aquarion", level: 51, icon: "npcs/Render_Aquarion.png" },
            { name: "Megalith", level: 53, icon: "npcs/Render_Megalith.png" },
            { name: "Abyssara", level: 55, icon: "npcs/Render_Abyssara.png" }
        ]
    },
    "Sector 10": {
        boss: { name: "Neomar", level: 100, icon: "npcs/Render_BOSSNeomar.png" },
        units: [
            { name: "Neptor", level: 57, icon: "npcs/Render_Neptor.png" },
            { name: "Seraphix", level: 58, icon: "npcs/Render_Seraphix.png" },
            { name: "Luminara", level: 60, icon: "npcs/Render_Luminara.png" }
        ]
    },
    "Sector 11": {
        boss: { name: "Karlon", level: 110, icon: "npcs/Render_BOSSKarlon.png" },
        units: [
            { name: "Umbrae", level: 44, icon: "npcs/Render_Umbrae.png" },
            { name: "Seraphix", level: 58, icon: "npcs/Render_Seraphix.png" },
            { name: "Luminara", level: 60, icon: "npcs/Render_Luminara.png" },
            { name: "Oceanar", level: 63, icon: "npcs/Render_Oceanar.png" },
            { name: "Voidaris", level: 66, icon: "npcs/Render_Voidaris.png" }
        ]
    },
    "Sector 12": {
        boss: { name: "Lamashu", level: 120, icon: "npcs/Render_BOSSLamashu.png" },
        units: [
            { name: "Luminox", level: 50, icon: "npcs/Render_Luminox.png" },
            { name: "Oceanar", level: 63, icon: "npcs/Render_Oceanar.png" },
            { name: "Voidaris", level: 66, icon: "npcs/Render_Voidaris.png" },
            { name: "Solara", level: 70, icon: "npcs/Render_Solara.png" },
            { name: "Noctuma", level: 72, icon: "npcs/Render_Nocturna.png" } // Fixed 'Noctuma' mapping to friend's 'Render_Nocturna'
        ]
    },
    "Sector 13": {
        boss: { name: "Massak", level: 130, icon: "npcs/Render_BOSSMassak.png" },
        units: [
            { name: "Noctuma", level: 72, icon: "npcs/Render_Nocturna.png" },
            { name: "Astralis", level: 75, icon: "npcs/Render_Astralis.png" },
            { name: "Aquarius", level: 78, icon: "npcs/Render_Aquarius.png" },
            { name: "Celestia", level: 81, icon: "npcs/Render_Celestia.png" },
            { name: "Hydronis", level: 82, icon: "npcs/Render_Hydronis.png" }
        ]
    },
    "Battle Zone": {
        boss: { name: "Senturia", level: 140, icon: "npcs/Render_BOSSSenturia.png" },
        units: [
            { name: "Etherion", level: 85, icon: "npcs/Render_Etherion.png" },
            { name: "Typhor", level: 87, icon: "npcs/Render_Typhor.png" },
            { name: "Luminate", level: 90, icon: "npcs/Render_Luminate.png" },
            { name: "Okinar", level: 92, icon: "npcs/Render_Okinar.png" },
            { name: "Thurion", level: 94, icon: "npcs/Render_Thurion.png" },
            { name: "Xantrum", level: 95, icon: "npcs/Render_Xantrum.png" },
            { name: "Palantro", level: 97, icon: "npcs/Render_Palantro.png" },
            { name: "Dravian", level: 99, icon: "npcs/Render_Dravian.png" }
        ]
    }
};