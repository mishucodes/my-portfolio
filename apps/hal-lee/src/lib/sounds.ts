import bookOpenSound from "#/assets/sounds/book-open.mp3";
import bookCloseSound from "#/assets/sounds/book-close.mp3";
import pageTurnSound1 from "#/assets/sounds/page-turn-1.mp3";
import pageTurnSound2 from "#/assets/sounds/page-turn-2.mp3";
import pageTurnSound3 from "#/assets/sounds/page-turn-3.mp3";

const soundNames = ["bookOpen", "bookClose", "pageTurn1", "pageTurn2", "pageTurn3"] as const;
export type SoundName = (typeof soundNames)[number];

const soundUrls: Record<SoundName, string> =
{
    bookOpen: bookOpenSound,
    bookClose: bookCloseSound,
    pageTurn1: pageTurnSound1,
    pageTurn2: pageTurnSound2,
    pageTurn3: pageTurnSound3,
};

let context: AudioContext | null = null;
const decodedBuffers = new Map<SoundName, Promise<AudioBuffer>>();

function getContext(): AudioContext
{
    if(context === null) context = new AudioContext();
    return context;
}

function loadBuffer(name: SoundName): Promise<AudioBuffer>
{
    const cached = decodedBuffers.get(name);
    if(cached !== undefined) return cached;

    const loading = fetch(soundUrls[name])
        .then((response) => response.arrayBuffer())
        .then((encoded) => getContext().decodeAudioData(encoded))
        .catch((error: unknown) =>
        {
            decodedBuffers.delete(name);
            throw error;
        });

    decodedBuffers.set(name, loading);
    return loading;
}

export async function preloadSounds(): Promise<void>
{
    await Promise.allSettled(soundNames.map(loadBuffer));
}

export async function playSound(name: SoundName, volume = 1): Promise<void>
{
    try
    {
        const ctx = getContext();
        if(ctx.state === "suspended") await ctx.resume();

        const source = ctx.createBufferSource();
        source.buffer = await loadBuffer(name);
        const gain = ctx.createGain();
        gain.gain.value = volume;
        source.connect(gain).connect(ctx.destination);
        source.start();
    }
    catch
    {
        return;
    }
}

const pageTurnSounds: SoundName[] = ["pageTurn1", "pageTurn2", "pageTurn3"];

export function playPageTurnSound(volume = 1): Promise<void>
{
    const randomIndex = Math.floor(Math.random() * pageTurnSounds.length);
    return playSound(pageTurnSounds[randomIndex], volume);
}
