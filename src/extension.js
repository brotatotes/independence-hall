// HABS PA-1430 sheets 9, 10 and 22. Short/long labels on sheet 10
// are oriented here to the world axes; the tower narrows slightly below.
import {feet,H} from './survey.js';
const room=(x,z)=>Object.freeze({eastWest:feet(...x),northSouth:feet(...z)});
export const dimensions=Object.freeze({
 court:room([40,4],[39,4]),tower:room([27,8],[27,11]),upperTower:room([27,8],[28]),
 lobby:room([20,3],[20,4]),gallery:room([100,9],[20,2]),
 committee:room([34,6],[20,2]),council:room([38,4],[20,2])
});
export const second=feet(23,9)-feet(2,6.75);
// Nominal square corners. Depth u is measured WEST from the back of
// the arcade, not from the face of the columns in Central Hall.
const east=-H-.52, depth=dimensions.court.eastWest;
export const court=Object.freeze({east,west:east-depth,depth,side:dimensions.court.northSouth/2,
 sash:[3.06,6.59,10.12],bar:4.74,gate:2.09,gap:.78,front:10.29,
 boxes:[{u:4.04,end:7.77,inner:3.21,sign:-1},{u:4.23,end:7.96,inner:3.22,sign:1}]
});
