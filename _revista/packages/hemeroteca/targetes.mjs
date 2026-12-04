import {createHash} from 'node:crypto';

export const marca = {src:'/marca/capcalera.png', alt:'La Tecnòloga'};
export function rutaTargeta(src) {
  const id = createHash('sha256').update(src).digest('hex');
  return '/targetes/'+id+'.jpg';
}
