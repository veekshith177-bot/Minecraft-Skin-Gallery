export async function fetchPlayer(username) {
  const res = await fetch(
    `https://playerdb.co/api/player/minecraft/${encodeURIComponent(username)}`
  );
  if (!res.ok) throw new Error('Player not found');
  const json = await res.json();
  if (!json.success || !json.data?.player) throw new Error('Player not found');
  return json.data.player;
}

export function detectModel(player) {
  try {
    const prop = player.properties?.find((p) => p.name === 'textures');
    if (!prop) return 'default';
    const data = JSON.parse(atob(prop.value));
    if (data.textures?.SKIN?.metadata?.model === 'slim') return 'slim';
  } catch {}
  return 'default';
}

export function getCapeUrl(player) {
  try {
    const prop = player.properties?.find((p) => p.name === 'textures');
    if (!prop) return null;
    const data = JSON.parse(atob(prop.value));
    if (data.textures?.CAPE?.url) {
      return data.textures.CAPE.url.replace(/^http:/, 'https:');
    }
  } catch {}
  return null;
}

export function skinUrl(uuid) {
  return `https://minotar.net/skin/${uuid}`;
}

export const ANIMS = {
  walk: 'WalkingAnimation',
  run: 'RunningAnimation',
  fly: 'FlyingAnimation',
  wave: 'WavingAnimation',
  crouch: 'CrouchingAnimation',
  swim: 'SwimmingAnimation',
};
