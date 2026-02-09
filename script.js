function triangleArea(base, height) 
{
  return ((base * height) / 2);
}

function sphereVolume(radius) 
{
  return (4 / 3) * Math.PI * (radius ** 3);
}

function distToMeters(distance,units)
{
    if(distance === 0 || units === "m")
    {
        return distance;
    }

    switch (units)
    {
        
        case "km":
            return distance * 1000;

        case "y":
            return distance * 0.9144;

        case "mi":
            return distance * 1609.344;
        default:
            return NaN;
    }
}

function timeToSeconds(time)
{
    let parts = time.split(":");
    let seconds = 0;

    if (parts.length === 3) 
    {
        seconds =Number(parts[0]) * 3600 + Number(parts[1]) * 60 +Number(parts[2]);
    } 

    else if (parts.length === 2)
    {
        seconds =Number(parts[0]) * 60 + Number(parts[1]);
    } 

    else 
    {
        seconds = Number(parts[0]);
    }

  return seconds;
}

console.log("Area of triangle (Base 3 , Height 4)" + triangleArea(3, 4).toFixed(1));
console.log("Area of triangle (Base 5 , Height 7)" +triangleArea(5, 7).toFixed(1));

console.log("Volume of sphere (radius 3): " + sphereVolume(3).toFixed(1));
console.log("Volume of sphere (radius 5): " + sphereVolume(5).toFixed(1));

console.log("50 m = " + distToMeters(50, "m").toFixed(2));
console.log("100 y = " + distToMeters(100, "y").toFixed(2));
console.log("1 mi = " + distToMeters(1, "mi").toFixed(2));
console.log("1.234 km = " + distToMeters(1.234, "km").toFixed(2));

console.log(timeToSeconds("02:33:21"));
console.log(timeToSeconds("00:04:51"));
console.log(timeToSeconds("04:51"));
console.log(timeToSeconds("00:13"));
console.log(timeToSeconds("13"));