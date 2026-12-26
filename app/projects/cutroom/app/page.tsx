import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./cutroom.module.css";

const REPO = "https://github.com/voltage-egatlov/cutroom";
const DOWNLOAD = `${REPO}/releases/latest`;

const TITLE = "Cutroom for Mac";
const DESCRIPTION =
    "You film yourself talking. Claude makes the first cut, and you decide the rest.";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.tejchhabra.com"),
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: "/projects/cutroom/app",
        images: ["/images/cutroom/style.png"],
    },
};

/** In order. `who` picks the lane the block sits in on the timeline. */
const STEPS: { who: "you" | "claude"; name: string; text: string }[] = [
    {
        who: "you",
        name: "Import",
        text: "Drop in one or two long takes. Pauses, retakes and rambling are fine.",
    },
    {
        who: "claude",
        name: "First cut",
        text: "Picks the best take of each line and puts them in an order that tells a story.",
    },
    {
        who: "you",
        name: "Cut",
        text: "Trim, split and reorder on the timeline. Fix a caption's words or timing.",
    },
    {
        who: "claude",
        name: "Polish",
        text: "Adds the b-roll, pictures and music, then renders the video. Your cut stays as you left it.",
    },
    {
        who: "you",
        name: "Review",
        text: "Watch it next to a list of anything that looks off. If you want it posted, approve the caption and time.",
    },
];

const NEEDS = [
    "A Mac with Apple silicon, macOS 15 or later, and about 5 GB free",
    "A paid Claude plan, or your own Anthropic API key",
    "To be 18 or older, which Claude requires",
    "Videos in English, for now",
    "Free Buffer and Vercel accounts, only if you want to post from the app",
];

const INSTALL = [
    "Download the latest version, open it, and drag Cutroom to Applications.",
    "Open Cutroom and choose where your videos should live.",
    "Follow the setup. It downloads the speech model (488 MB) and connects Claude.",
];

function DownloadButton() {
    return (
        <a href={DOWNLOAD} className={styles.download}>
            Download for Mac
        </a>
    );
}

export default function CutroomLandingPage() {
    return (
        <div className={`${styles.page} font-sans`}>
            <div className={styles.inner}>
                <nav className={styles.nav}>
                    <Link href="/projects/cutroom">← About the project</Link>
                    <a href={REPO}>GitHub</a>
                </nav>

                <main>
                    <header className={styles.hero}>
                        <Image
                            src="/images/cutroom/icon.png"
                            alt=""
                            width={88}
                            height={88}
                            priority
                        />
                        <h1>
                            You film yourself talking. Claude makes the first cut, and
                            you decide the rest.
                        </h1>
                        <p>
                            Cutroom is a free Mac app that turns long, messy takes into
                            short vertical videos for TikTok and Instagram, in a style
                            you design.
                        </p>
                        <div className={styles.actions}>
                            <DownloadButton />
                            <span>macOS 15 or later, Apple silicon</span>
                        </div>
                    </header>

                    <section aria-labelledby="how" className={styles.how}>
                        <h2 id="how">How a video gets made</h2>
                        <ol className={styles.timeline}>
                            {STEPS.map((step) => (
                                <li key={step.name} data-who={step.who}>
                                    <div className={styles.block}>
                                        {step.who === "you" ? "You" : "Claude"}
                                    </div>
                                    <h3>{step.name}</h3>
                                    <p>{step.text}</p>
                                </li>
                            ))}
                            <li aria-hidden className={styles.playhead} />
                        </ol>
                    </section>

                    <section aria-labelledby="style" className={styles.look}>
                        <Image
                            src="/images/cutroom/style.png"
                            alt="Cutroom's setup, with controls for font, colour, caption position and cuts beside a preview of a vertical video"
                            width={800}
                            height={622}
                            sizes="(min-width: 900px) 600px, 100vw"
                        />
                        <div>
                            <h2 id="style">Every video looks like yours</h2>
                            <p>
                                Tell Cutroom what you make and how it should feel, and
                                Claude suggests three looks. Change the closest one with
                                the controls, or by asking for “calmer” or “bigger words”.
                            </p>
                            <p>
                                Your rules are saved in plain words, like “never cover my
                                hands”. Claude reads them before every cut.
                            </p>
                        </div>
                    </section>

                    <section aria-labelledby="footage" className={styles.footage}>
                        <h2 id="footage">Where your footage goes</h2>
                        <p>
                            Editing and transcription happen on your Mac, and your
                            original clips are never changed. Claude gets the text of what
                            you said and still frames from your clips. If you schedule a
                            post, the finished video is uploaded to your own Vercel
                            storage so Buffer can fetch it.
                        </p>
                    </section>

                    <div className={styles.columns}>
                        <section aria-labelledby="needs">
                            <h2 id="needs">What you need</h2>
                            <ul>
                                {NEEDS.map((need) => (
                                    <li key={need}>{need}</li>
                                ))}
                            </ul>
                        </section>
                        <section aria-labelledby="install">
                            <h2 id="install">Install</h2>
                            <ol>
                                {INSTALL.map((step) => (
                                    <li key={step}>{step}</li>
                                ))}
                            </ol>
                            <DownloadButton />
                        </section>
                    </div>
                </main>

                <footer className={styles.footer}>
                    <p>
                        This is an early version. If something breaks,{" "}
                        <a href={`${REPO}/issues`}>open an issue</a>. The code is on{" "}
                        <a href={REPO}>GitHub</a> under the MIT licence.
                    </p>
                    <p>
                        Cutroom is not made by or affiliated with Anthropic, Buffer or
                        Vercel.
                    </p>
                </footer>
            </div>
        </div>
    );
}
