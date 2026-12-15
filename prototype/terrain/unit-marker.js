import * as T from 'three';

// Map north is -Z in the viewer. Heading increases clockwise toward +X.
export function unitGeometry() {
  return new T.ConeGeometry(1.5,5,4).rotateX(-Math.PI/2);
}

export function setUnitMatrix(matrix,position,heading,scale=1) {
  const angle=Number.isFinite(heading) ? heading : 180;
  return matrix.makeRotationY(-angle*Math.PI/180).scale(new T.Vector3(scale,scale,scale)).setPosition(position);
}
