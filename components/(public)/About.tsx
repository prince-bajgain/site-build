import Image from "next/image";
import Container from '@/components/ui/container';

type AboutStat = {
    number: string;
    label: string;
    suffix?: string;
};

type AboutValue = {
    title: string;
    description: string;
};

type AboutTeamMember = {
    name: string;
    role: string;
    image: string;
};

export type AboutTheme = {
    pageBackground: string;
    heroBackground: string;
    introBackground: string;
    statsBackground: string;
    valuesBackground: string;
    teamBackground: string;
    cardBackground: string;
    accentColor: string;
    textColor: string;
    mutedTextColor: string;
    headingColor: string;
    borderColor: string;
    heroOverlay: string;
    heroTextColor: string;
};

export type AboutPageProps = {
    title?: string;
    heroImage?: string;
    storyTitle?: string;
    storyText?: string;
    stats?: AboutStat[];
    values?: AboutValue[];
    teamMembers?: AboutTeamMember[];
    theme?: Partial<AboutTheme>;
};

const DEFAULT_STATS: AboutStat[] = [
    { number: '20', label: 'Team Members', suffix: '+' },
    { number: '2026', label: 'Years of Establishment', suffix: '' },
    { number: '400', label: 'Happy Guests', suffix: '+' },
    { number: '50', label: 'Awards & Recognition', suffix: '+' },
];

const DEFAULT_VALUES: AboutValue[] = [
    {
        title: 'Passion',
        description:
            'Every detail is perfected with passion, from the thread count of our linens to the arrangement of fresh flowers in every room.',
    },
    {
        title: 'Integrity',
        description:
            'We honor the art of classic hospitality with unwavering integrity, earning the trust of generations of guests.',
    },
    {
        title: 'Excellence',
        description:
            "Our pursuit of excellence is relentless — we don't settle until every guest's experience surpasses their expectations.",
    },
];

const DEFAULT_TEAM: AboutTeamMember[] = [
    { name: 'Sir Richard Ashford', role: 'Chairman & Owner', image: '/auth/auth-girl.jpg' },
    { name: 'Sir Richard Ashford', role: 'Chairman & Owner', image: '/auth/auth-girl.jpg' },
    { name: 'Sir Richard Ashford', role: 'Chairman & Owner', image: '/auth/auth-girl.jpg' },
];

const DEFAULT_THEME: AboutTheme = {
    pageBackground: '#ffffff',
    heroBackground: '#fdfdfd',
    introBackground: '#ffffff',
    statsBackground: '#08131f',
    valuesBackground: '#fdf8ee',
    teamBackground: '#ffffff',
    cardBackground: '#ffffff',
    accentColor: '#C9960C',
    textColor: '#15395B',
    mutedTextColor: '#AB800A',
    headingColor: '#0B1E31',
    borderColor: 'rgba(201, 150, 12, 0.30)',
    heroOverlay: 'rgba(8, 19, 31, 0.45)',
    heroTextColor: '#ffffff',
};

const mergeTheme = (theme?: Partial<AboutTheme>): AboutTheme => ({
    ...DEFAULT_THEME,
    ...theme,
});

export default function AboutPage({
    title = 'About Us',
    heroImage = '/public/about-banner.png',
    storyTitle = 'Our Story',
    storyText =
        "Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.\n\nFrom our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.",
    stats = DEFAULT_STATS,
    values = DEFAULT_VALUES,
    teamMembers = DEFAULT_TEAM,
    theme,
}: AboutPageProps) {
    const colors = mergeTheme(theme);

    return (
        <main className="min-h-screen" style={{ backgroundColor: colors.pageBackground, color: colors.textColor }}>
            <section
                className="relative overflow-hidden"
                style={{ backgroundColor: colors.heroBackground, color: colors.heroTextColor }}
            >
                <div className="absolute inset-0">
                    <Image src={heroImage} alt={title} fill priority className="object-cover" />
                    <div className="absolute inset-0" style={{ backgroundColor: colors.heroOverlay }} />
                </div>

                <div className="relative z-10 flex min-h-60 items-center justify-center px-4 py-20 text-center md:min-h-80 md:py-28">
                    <div>
                        <h1 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: 'var(--font-cormorant)' }}>
                            {title}
                        </h1>
                        <div className="mx-auto mt-4 h-0.5 w-16" style={{ backgroundColor: colors.accentColor }} />
                    </div>
                </div>
            </section>

            <section className="mb-6" style={{ backgroundColor: colors.introBackground }}>
                <Container>
                    <div className="flex flex-col items-center justify-center gap-12 py-12 md:flex-row md:gap-20 md:py-16">
                        <div className="flex-1">
                            <h2
                                className="text-2xl font-bold md:text-3xl"
                                style={{ fontFamily: 'var(--font-cormorant)', color: colors.headingColor }}
                            >
                                {storyTitle}
                            </h2>
                            <div className="mt-3 h-0.5 w-14" style={{ backgroundColor: colors.accentColor }} />

                            <p className="mt-4 whitespace-pre-line leading-relaxed" style={{ color: colors.textColor }}>
                                {storyText}
                            </p>
                        </div>

                        <div className="shrink-0">
                            <Image
                                src={heroImage}
                                alt={`${title} story image`}
                                width={300}
                                height={500}
                                className="h-44 w-44 object-cover md:h-54 md:w-96 lg:h-66 lg:w-96"
                                priority
                            />
                        </div>
                    </div>
                </Container>
            </section>

            <section className="py-16 md:py-24" style={{ backgroundColor: colors.statsBackground }}>
                <Container>
                    <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
                        {stats.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="flex items-baseline justify-center gap-1">
                                    <h3
                                        className="text-4xl font-bold md:text-5xl"
                                        style={{ fontFamily: 'var(--font-cormorant)', color: colors.accentColor }}
                                    >
                                        {stat.number}
                                    </h3>
                                    {stat.suffix ? (
                                        <span className="text-2xl font-bold md:text-3xl" style={{ color: colors.accentColor }}>
                                            {stat.suffix}
                                        </span>
                                    ) : null}
                                </div>
                                <p className="mt-2 text-sm md:text-base" style={{ color: colors.heroTextColor }}>
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="py-16 md:py-24" style={{ backgroundColor: colors.valuesBackground }}>
                <Container>
                    <div className="mb-10 text-center">
                        <p className="mb-2 text-sm font-bold uppercase" style={{ color: colors.accentColor }}>
                            What We Believe
                        </p>
                        <h3
                            className="text-2xl font-bold md:text-3xl"
                            style={{ fontFamily: 'var(--font-cormorant)', color: colors.headingColor }}
                        >
                            Our Core Values
                        </h3>
                        <div className="mx-auto mt-3 h-0.5 w-14" style={{ backgroundColor: colors.accentColor }} />
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="rounded-sm border px-8 py-10 text-center"
                                style={{ backgroundColor: colors.cardBackground, borderColor: colors.borderColor }}
                            >
                                <h4
                                    className="mb-4 text-xl font-bold"
                                    style={{ fontFamily: 'var(--font-cormorant)', color: colors.mutedTextColor }}
                                >
                                    {value.title}
                                </h4>
                                <p className="text-sm leading-relaxed" style={{ color: colors.textColor }}>
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="py-16 md:py-24" style={{ backgroundColor: colors.teamBackground }}>
                <Container>
                    <div className="mb-10 text-center">
                        <p className="mb-2 text-sm font-bold uppercase" style={{ color: colors.accentColor }}>
                            Our People
                        </p>
                        <h3
                            className="text-2xl font-bold md:text-3xl"
                            style={{ fontFamily: 'var(--font-cormorant)', color: colors.headingColor }}
                        >
                            Leadership Team
                        </h3>
                        <div className="mx-auto mt-3 h-0.5 w-14" style={{ backgroundColor: colors.accentColor }} />
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {teamMembers.map((member, index) => (
                            <div
                                key={`${member.name}-${member.role}-${index}`}
                                className="overflow-hidden rounded-sm border"
                                style={{ backgroundColor: colors.cardBackground, borderColor: colors.borderColor }}
                            >
                                <div className="relative h-64">
                                    <Image src={member.image} alt={member.name} fill className="object-cover" />
                                </div>
                                <div className="p-6 text-center">
                                    <h4
                                        className="mb-2 text-xl font-bold"
                                        style={{ fontFamily: 'var(--font-cormorant)', color: colors.mutedTextColor }}
                                    >
                                        {member.name}
                                    </h4>
                                    <p className="text-sm uppercase tracking-wide" style={{ color: colors.textColor }}>
                                        {member.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </main>
    );
}