// HABS PA-1430, sheet 9, first-floor plan. Original dimensions in inches.
// https://cdn.loc.gov/master/pnp/habshaer/pa/pa0900/pa0939/sheet/00009a.tif
// The north arrow points down on the original sheet. +x is geographic east, +z south.
export const inch = 0.0254;
export const feet = (ft, inches = 0) => (ft * 12 + inches) * inch;
export const hall = Object.freeze({eastWest:feet(19,11),northSouth:feet(39,5)});
export const assembly = Object.freeze({eastWest:feet(40,4),northSouth:feet(38,6)});
export const references = Object.freeze({
  survey:'https://www.loc.gov/item/pa0939/',
  plan:9, section:22, hallElevations:26, hallDoor:27, hallCeiling:28,
  assemblyElevations:[29,30], assemblyFrieze:31, hallPhoto:40, assemblyNorthPhoto:75
});

// Scaled readings in metres; not dimension callouts. Origin at hall centre,
// z=0 on the portal axis. See SOURCES.md for precision and phase differences.
export const H=hall.eastWest/2, L=hall.northSouth/2;
export const portal=Object.freeze({width:1.35,height:2.89,depth:.65,z:0});
export const W=H+portal.depth, E=W+assembly.eastWest;
export const N=-assembly.northSouth/2, S=-N;
export const arcade=Object.freeze({axes:[-4.53,-1.51,1.51,4.53],
  base:1.12,radius:.245,cap:5.05,spring:3.65,inner:1.02,outer:1.24,ceiling:6.0});
export const chamber=Object.freeze({ceiling:6,cove:4.9,bar:W+3.07,gate:1.4,rail:.94,
  sash:[W+3.08,W+6.59,W+10.1],sill:1.26,head:4.01,sashWidth:1.42,
  focal:-.14,hearth:[-2.93,2.65],daisWidth:3.18,daisDepth:2.85,daisHeight:.32});
